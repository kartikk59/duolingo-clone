"""Seed content for the Spanish course.

Each exercise is one of:
  - choice:    pick the correct Spanish translation from options
  - translate: type the Spanish translation
  - fill:      pick the word that fills the blank
  - wordbank:  tap words to build the Spanish sentence
  - match:     match Spanish words with their English meanings

Answers may contain alternatives separated by "|".
"""


def choice(prompt, question, options, answer, hint=""):
    return {
        "type": "choice",
        "prompt": prompt,
        "question": question,
        "options": options,
        "answer": answer,
        "hint": hint,
    }


def translate(prompt, question, answer, hint="", options=None):
    return {
        "type": "translate",
        "prompt": prompt,
        "question": question,
        "options": options or [],
        "answer": answer,
        "hint": hint,
    }


def fill(prompt, question, options, answer, hint=""):
    return {
        "type": "fill",
        "prompt": prompt,
        "question": question,
        "options": options,
        "answer": answer,
        "hint": hint,
    }


def wordbank(prompt, question, words, answer, hint=""):
    return {
        "type": "wordbank",
        "prompt": prompt,
        "question": question,
        "options": words,
        "answer": answer,
        "hint": hint,
    }


def match(prompt, question, pairs, hint=""):
    return {
        "type": "match",
        "prompt": prompt,
        "question": question,
        "options": [{"left": left, "right": right} for left, right in pairs],
        "answer": "",
        "hint": hint,
    }


UNITS = [
    {
        "title": "Order at a café",
        "section": 1,
        "unit_number": 1,
        "color": "#58cc02",
        "lessons": [
            {
                "title": "Order food and drinks",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "bread", ["pan", "leche", "agua"], "pan"),
                    choice("Choose the Spanish translation", "coffee", ["té", "café", "jugo"], "café"),
                    choice("Choose the Spanish translation", "water", ["vino", "agua", "leche"], "agua"),
                    translate("Write this in Spanish", "I want a coffee", "Quiero un café|Yo quiero un café"),
                    fill("Fill in the blank", "Un café, por ___.", ["favor", "gracias", "nada"], "favor"),
                    wordbank(
                        "Translate this sentence",
                        "I want water",
                        ["agua", "Quiero", "un", "café"],
                        "Quiero agua",
                    ),
                    match(
                        "Tap the matching pairs",
                        "Match the Spanish words with their English meanings",
                        [("café", "coffee"), ("agua", "water"), ("pan", "bread")],
                    ),
                ],
            },
            {
                "title": "Pay for your meal",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "the bill", ["la mesa", "la cuenta", "la propina"], "la cuenta"),
                    choice("Choose the Spanish translation", "money", ["el dinero", "el menú", "el vaso"], "el dinero"),
                    translate("Write this in Spanish", "The bill, please", "La cuenta, por favor"),
                    fill("Fill in the blank", "¿Cuánto ___ el café?", ["cuesta", "cuestan", "costar"], "cuesta"),
                    choice("Choose the Spanish translation", "How much is it?", ["¿Dónde está?", "¿Cuánto cuesta?", "¿Qué es?"], "¿Cuánto cuesta?"),
                ],
            },
            {
                "title": "Talk about the café",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "table", ["silla", "mesa", "puerta"], "mesa"),
                    choice("Choose the Spanish translation", "waiter", ["cocinero", "camarero", "cliente"], "camarero"),
                    translate("Write this in Spanish", "The café is open", "El café está abierto"),
                    fill("Fill in the blank", "La mesa ___ grande.", ["es", "son", "están"], "es"),
                    choice("Choose the Spanish translation", "I like the café", ["Me gusta el café", "Quiero el café", "Tengo el café"], "Me gusta el café"),
                ],
            },
            {
                "title": "Café review",
                "icon": "trophy",
                "exercises": [
                    translate("Write this in Spanish", "I drink water", "Bebo agua|Yo bebo agua"),
                    choice("Choose the Spanish translation", "Good morning", ["Buenas noches", "Buenos días", "Buenas tardes"], "Buenos días"),
                    fill("Fill in the blank", "El pan ___ delicioso.", ["es", "está", "son"], "es"),
                    translate("Write this in Spanish", "Thank you very much", "Muchas gracias"),
                    choice("Choose the Spanish translation", "Where is the bathroom?", ["¿Dónde está el baño?", "¿Cómo estás?", "¿Qué hora es?"], "¿Dónde está el baño?"),
                    match(
                        "Tap the matching pairs",
                        "Match the Spanish words with their English meanings",
                        [("café", "coffee"), ("agua", "water"), ("pan", "bread")],
                    ),
                ],
            },
        ],
    },
    {
        "title": "Get around town",
        "section": 1,
        "unit_number": 2,
        "color": "#1cb0f6",
        "lessons": [
            {
                "title": "Ask for directions",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "left", ["derecha", "izquierda", "recto"], "izquierda"),
                    choice("Choose the Spanish translation", "right", ["derecha", "izquierda", "cerca"], "derecha"),
                    translate("Write this in Spanish", "Where is the station?", "¿Dónde está la estación?"),
                    fill("Fill in the blank", "Gira a la ___.", ["derecha", "calle", "ciudad"], "derecha"),
                    choice("Choose the Spanish translation", "straight ahead", ["todo recto", "muy lejos", "a la vuelta"], "todo recto"),
                    wordbank(
                        "Translate this sentence",
                        "Where is the bus?",
                        ["el", "está", "¿Dónde", "autobús", "la"],
                        "¿Dónde está el autobús?",
                    ),
                ],
            },
            {
                "title": "Take the bus",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "bus", ["tren", "autobús", "coche"], "autobús"),
                    choice("Choose the Spanish translation", "ticket", ["billete", "maleta", "mapa"], "billete"),
                    translate("Write this in Spanish", "I take the bus", "Tomo el autobús|Yo tomo el autobús"),
                    fill("Fill in the blank", "El autobús ___ aquí.", ["para", "pasa", "vive"], "para"),
                    choice("Choose the Spanish translation", "How much is the ticket?", ["¿Cuánto cuesta el billete?", "¿Dónde está el autobús?", "¿A qué hora sale?"], "¿Cuánto cuesta el billete?"),
                ],
            },
            {
                "title": "Talk about the weather",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "It's sunny", ["Hace sol", "Hace frío", "Llueve"], "Hace sol"),
                    choice("Choose the Spanish translation", "It's raining", ["Está lloviendo", "Está nevando", "Hace calor"], "Está lloviendo"),
                    translate("Write this in Spanish", "It's cold today", "Hace frío hoy|Hoy hace frío"),
                    fill("Fill in the blank", "Hoy ___ calor.", ["hace", "está", "es"], "hace"),
                    choice("Choose the Spanish translation", "the weather", ["el tiempo", "el viento", "el verano"], "el tiempo"),
                ],
            },
            {
                "title": "Town review",
                "icon": "trophy",
                "exercises": [
                    translate("Write this in Spanish", "The city is big", "La ciudad es grande"),
                    choice("Choose the Spanish translation", "street", ["calle", "plaza", "puente"], "calle"),
                    fill("Fill in the blank", "Vivo ___ la ciudad.", ["en", "a", "de"], "en"),
                    translate("Write this in Spanish", "I walk to the park", "Camino al parque|Yo camino al parque"),
                    choice("Choose the Spanish translation", "park", ["parque", "playa", "campo"], "parque"),
                    match(
                        "Tap the matching pairs",
                        "Match the Spanish words with their English meanings",
                        [("calle", "street"), ("parque", "park"), ("ciudad", "city")],
                    ),
                ],
            },
        ],
    },
    {
        "title": "Talk about family",
        "section": 1,
        "unit_number": 3,
        "color": "#ce82ff",
        "lessons": [
            {
                "title": "Introduce your family",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "mother", ["madre", "padre", "tía"], "madre"),
                    choice("Choose the Spanish translation", "father", ["padre", "hermano", "abuelo"], "padre"),
                    translate("Write this in Spanish", "This is my family", "Esta es mi familia"),
                    fill("Fill in the blank", "Mi ___ se llama Ana.", ["madre", "hermano", "perro"], "madre"),
                    choice("Choose the Spanish translation", "brother", ["hermano", "hermana", "primo"], "hermano"),
                    wordbank(
                        "Translate this sentence",
                        "This is my family",
                        ["mi", "familia", "Esta", "es", "tu"],
                        "Esta es mi familia",
                    ),
                ],
            },
            {
                "title": "Describe people",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "tall", ["alto", "bajo", "gordo"], "alto"),
                    choice("Choose the Spanish translation", "kind", ["amable", "triste", "rápido"], "amable"),
                    translate("Write this in Spanish", "My sister is smart", "Mi hermana es inteligente"),
                    fill("Fill in the blank", "Mi padre ___ muy amable.", ["es", "está", "son"], "es"),
                    choice("Choose the Spanish translation", "She has brown hair", ["Ella tiene el pelo castaño", "Ella es pelirroja", "Él tiene pelo largo"], "Ella tiene el pelo castaño"),
                ],
            },
            {
                "title": "Talk about ages",
                "icon": "star",
                "exercises": [
                    choice("Choose the Spanish translation", "years old", ["años", "días", "meses"], "años"),
                    translate("Write this in Spanish", "I am twenty years old", "Tengo veinte años|Yo tengo veinte años"),
                    fill("Fill in the blank", "Mi abuelo ___ ochenta años.", ["tiene", "es", "está"], "tiene"),
                    choice("Choose the Spanish translation", "young", ["joven", "viejo", "mayor"], "joven"),
                    choice("Choose the Spanish translation", "How old are you?", ["¿Cuántos años tienes?", "¿Cómo te llamas?", "¿Dónde vives?"], "¿Cuántos años tienes?"),
                ],
            },
            {
                "title": "Family review",
                "icon": "trophy",
                "exercises": [
                    translate("Write this in Spanish", "I have two brothers", "Tengo dos hermanos|Yo tengo dos hermanos"),
                    choice("Choose the Spanish translation", "grandmother", ["abuela", "abuelo", "mamá"], "abuela"),
                    fill("Fill in the blank", "Mi familia ___ grande.", ["es", "está", "son"], "es"),
                    translate("Write this in Spanish", "We are a family", "Somos una familia"),
                    choice("Choose the Spanish translation", "son", ["hijo", "hija", "padre"], "hijo"),
                    match(
                        "Tap the matching pairs",
                        "Match the Spanish words with their English meanings",
                        [("madre", "mother"), ("padre", "father"), ("hermana", "sister")],
                    ),
                ],
            },
        ],
    },
]
