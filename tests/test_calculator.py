import unittest
from calculator import Calculator, ScientificCalculator


class CalculatorTests(unittest.TestCase):
    def setUp(self):
        self.calc = ScientificCalculator()

    def test_add(self):
        self.assertEqual(self.calc.calculate("add", 5, 3), 8)

    def test_subtract(self):
        self.assertEqual(self.calc.calculate("subtract", 5, 3), 2)

    def test_multiply(self):
        self.assertEqual(self.calc.calculate("multiply", 5, 3), 15)

    def test_divide_by_zero(self):
        with self.assertRaises(ZeroDivisionError):
            self.calc.calculate("divide", 5, 0)

    def test_power(self):
        self.assertEqual(self.calc.calculate("power", 2, 3), 8)

    def test_sqrt_negative(self):
        with self.assertRaises(ValueError):
            self.calc.calculate("sqrt", -4)

    def test_invalid_input(self):
        with self.assertRaises(TypeError):
            self.calc.calculate("add", "abc", 2)


if __name__ == "__main__":
    unittest.main()
