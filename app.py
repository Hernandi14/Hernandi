from flask import Flask, jsonify, render_template, request
from calculator import Calculator, ScientificCalculator

app = Flask(__name__)
calculator = ScientificCalculator()


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "message": "Calculator API is running"}), 200


@app.post("/api/calculate")
def calculate():
    """REST endpoint: menerima JSON dan mengembalikan hasil perhitungan."""
    try:
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({"error": "Request harus berupa JSON object."}), 400

        operation = data.get("operation")
        a = data.get("a")
        b = data.get("b")

        if not operation:
            return jsonify({"error": "Field 'operation' wajib diisi."}), 400
        if a is None:
            return jsonify({"error": "Field 'a' wajib diisi."}), 400

        result = calculator.calculate(operation, a, b)
        return jsonify({
            "operation": operation,
            "a": a,
            "b": b,
            "result": result
        }), 200

    except (ValueError, TypeError) as error:
        return jsonify({"error": str(error)}), 400
    except ZeroDivisionError as error:
        return jsonify({"error": str(error)}), 400
    except Exception:
        app.logger.exception("Unexpected calculation error")
        return jsonify({"error": "Terjadi kesalahan pada server."}), 500


@app.errorhandler(404)
def not_found(_error):
    if request.path.startswith("/api/"):
        return jsonify({"error": "Endpoint API tidak ditemukan."}), 404
    return "Halaman tidak ditemukan.", 404


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
