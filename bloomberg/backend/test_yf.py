import yfinance as yf

def test_yf():
    try:
        aapl = yf.Ticker("AAPL")
        hist = aapl.history(period="1d")
        if not hist.empty:
            print("YFinance is working! Successfully fetched AAPL data:")
            print(hist.head())
        else:
            print("YFinance returned empty data for AAPL.")
    except Exception as e:
        print(f"Error connecting to YFinance: {e}")

if __name__ == '__main__':
    test_yf()
