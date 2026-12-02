
import math


class Calculator:
    """Kalkulator dasar dengan konsep encapsulation."""

    def __init__(self):
        self.__supported_operations = {
            "add", "subtract", "multiply", "divide"
        }

    def _to_number(self, value, field_name):
        if isinstance(value, bool):
            raise TypeError(f"'{field_name}' harus berupa angka.")

        try:
            number = float(value)
        except (TypeError, ValueError):
            raise TypeError(f"'{field_name}' harus berupa angka.")

        if not math.isfinite(number):
            raise ValueError(
                f"'{field_name}' harus berupa angka yang valid."
            )

        return number

    def calculate(self, operation, a, b=None):
        if operation not in self.__supported_operations:
            raise ValueError("Operasi tidak dikenal.")

        x = self._to_number(a, "a")
        y = self._to_number(b, "b")

        if operation == "add":
            return x + y

        if operation == "subtract":
            return x - y

        if operation == "multiply":
            return x * y

        if operation == "divide":
            if y == 0:
                raise ZeroDivisionError(
                    "Tidak dapat membagi dengan nol."
                )
            return x / y


class ScientificCalculator(Calculator):
    """Kalkulator ilmiah menggunakan konsep inheritance."""

    def calculate(self, operation, a, b=None):

        if operation == "power":
            x = self._to_number(a, "a")
            y = self._to_number(b, "b")
            return x ** y

        if operation == "percent":
            x = self._to_number(a, "a")
            return x / 100

        if operation == "sqrt":
            x = self._to_number(a, "a")

            if x < 0:
                raise ValueError(
                    "Akar kuadrat bilangan negatif tidak tersedia."
                )

            return math.sqrt(x)

        return super().calculate(operation, a, b)
