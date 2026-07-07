
import random
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Frases personalizadas que o gatinho vai pensar no site
frases_gatinho = [
    "Shhh... O Richard está monitorando a Fenda 000.",
    "Você ouviu esse chiado na frequência de 3.850 Hz?",
    "Meus bigodes estão sentindo estática digital...",
    "Guarde este segredo: ninguém esteve aqui. (=^w^=)",
    "As dimensões mudam quando a gente pisca.",
    "Cuidado com as criaturas do fundo do acervo...",
]


@app.route("/api/gatinho/pensar", methods=["GET"])
def gatinho_pensar():
  frase_escolhida = random.choice(frases_gatinho)
  return jsonify({"pensamento": frase_escolhida})


if __name__ == "__main__":
  app.run(port=5000)

