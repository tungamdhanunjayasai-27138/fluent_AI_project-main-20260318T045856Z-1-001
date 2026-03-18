def analyze_speech_simple(reference_text, transcript, duration):
    """Simple fallback analyzer when Gemini fails"""
    ref_words = reference_text.lower().split()
    transcript_words = transcript.lower().split() if transcript else []
    
    words_correct = [w for w in ref_words if w in transcript_words]
    words_missed = [w for w in ref_words if w not in transcript_words]
    
    pronunciation_score = (len(words_correct) / len(ref_words)) * 100 if ref_words else 0
    
    if duration > 0 and transcript_words:
        words_per_min = (len(transcript_words) / duration) * 60
        fluency_score = min(100, max(40, (words_per_min / 130) * 100))
    else:
        fluency_score = 50
    
    feedback = f"You pronounced {len(words_correct)} out of {len(ref_words)} words correctly."
    
    return {
        "words_correct": words_correct,
        "words_missed": words_missed,
        "pronunciation_score": pronunciation_score,
        "fluency_score": fluency_score,
        "feedback": feedback
    }