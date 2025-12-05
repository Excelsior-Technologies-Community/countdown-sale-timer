import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SaleCountdown = () => {
  const navigate = useNavigate();
  const SALE_DURATION_DAYS = 3; // sale ends in 3 days

  // Get or create target date
  const getTargetDate = () => {
    const saved = localStorage.getItem("sale_end_date");

    if (saved) return parseInt(saved);

    const newTarget =
      new Date().getTime() + SALE_DURATION_DAYS * 24 * 60 * 60 * 1000;

    localStorage.setItem("sale_end_date", newTarget);
    return newTarget;
  };

  const target = getTargetDate();

  // Calculate time remaining
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) {
    return (
      <div className="text-center text-red-500 text-3xl font-bold mt-20">
        Sale Ended!
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#ff9a9e] to-[#fad0c4] flex items-center justify-center px-6 py-20">
      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-xl w-full text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-5 tracking-tight">
          Big Sale Ending Soon!
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Limited-time offer — grab your deal before it's gone.
        </p>

        <div className="grid grid-cols-4 gap-5">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div
              key={label}
              className="bg-[#f4f4f4] rounded-xl p-5 shadow-md hover:shadow-xl transition-all"
            >
              <p className="text-3xl font-extrabold text-gray-900">{value}</p>
              <span className="text-sm uppercase text-gray-500 font-semibold">
                {label}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/products")}
          className="mt-10 w-full bg-[#00c0a0] text-white py-3 rounded-xl text-lg font-semibold tracking-wide shadow-lg hover:bg-[#0c4fe0] transition-all cursor-pointer"
        >
          Shop Now →
        </button>
      </div>
    </div>
  );
};

export default SaleCountdown;
