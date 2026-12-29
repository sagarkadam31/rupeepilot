# RupeePilot

**A local-first INR money and cash-flow tracker for individuals, freelancers and small businesses in India.**

RupeePilot helps you record income and expenses, set category budgets, review monthly cash flow and keep a simple view of business income and costs. No account, bank connection or paid backend is required.

> **Status:** Early MVP (0.1.0). This is a community project and personal record-keeping aid, not a regulated accounting product.

## MVP features
- Income and expense entries in INR (₹)
- Personal/business tagging
- Monthly income, expense and net cash-flow totals
- Category-wise expense breakdown
- Monthly category budgets
- Transaction search and filtering
- CSV import and export
- Browser-local storage; no account or bank connection
- Responsive interface and automated tests

## Run locally
Requirements: a modern browser; Node.js 20+ for tests.

```bash
git clone https://github.com/sagarkadam31/rupeepilot.git
cd rupeepilot
python3 -m http.server 4173
```
Open http://localhost:4173.

Run tests with `npm test`.

## Privacy
Data is stored in this browser profile using localStorage. There is no server, analytics, telemetry or bank integration in this MVP. Clearing browser site data may delete records; export backups regularly. CSV files are not encrypted. Avoid shared/public devices and do not enter bank credentials or government identifiers.

## Product boundaries
RupeePilot is not financial, investment, tax, legal or accounting advice. Business surplus is a simple income-minus-expense figure, not statutory profit or taxable income.

## Contributing
Bug reports, ideas and code contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Never post real financial records or credentials in public issues.

## Roadmap
See [ROADMAP.md](ROADMAP.md).

## License
MIT. See [LICENSE](LICENSE).
