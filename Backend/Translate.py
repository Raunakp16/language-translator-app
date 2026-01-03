import sys
import json
from googletrans import Translator

def translate_text(text, target_lang="en"):
    translator = Translator()
    result = translator.translate(text, dest=target_lang)
    return result.text

if __name__ == "__main__":
    # Read input from Node.js
    input_data = sys.stdin.read()
    data = json.loads(input_data)

    text = data.get("text", "")
    target_lang = data.get("target", "en")

    translated_text = translate_text(text, target_lang)

    # Send output back to Node.js
    output = {
        "translatedText": translated_text
    }

    print(json.dumps(output))
