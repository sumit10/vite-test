import { useEffect, useState } from "react";
import type { Route } from "./+types/coming-soon";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Coming Soon - John Doe Portfolio" },
    { name: "description", content: "Something amazing is coming soon..." },
  ];
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function Countdown() {
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateCountdown = () => {
      const launchDate = new Date("2025-12-31T23:59:59Z").getTime();
      const now = new Date().getTime();
      const difference = launchDate - now;

      if (difference > 0) {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const CountdownBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-6 md:p-8 shadow-lg min-w-24 md:min-w-32">
        <span className="text-4xl md:text-5xl font-bold text-white">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-gray-600 font-semibold mt-3 text-sm md:text-base uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 to-purple-100/20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-left">
          Something Amazing is{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Coming Soon
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fade-in-right">
          We're working on something incredible. Get ready to see what's next!
        </p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-16 animate-fade-in-left">
          <CountdownBox value={countdown.days} label="Days" />
          <CountdownBox value={countdown.hours} label="Hours" />
          <CountdownBox value={countdown.minutes} label="Minutes" />
          <CountdownBox value={countdown.seconds} label="Seconds" />
        </div>

        <div className="max-w-md mx-auto animate-fade-in-right">
          <p className="text-gray-600 mb-6">
            Enter your email to be notified when we launch
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-3 rounded-full border-2 border-blue-600 focus:outline-none focus:border-purple-600 transition-colors"
            />
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 whitespace-nowrap">
              Notify Me
            </button>
          </div>
        </div>

        <div className="mt-16 flex justify-center gap-8">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-lg transition-all duration-300"
          >
            <i className="fab fa-twitter text-xl"></i>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-lg transition-all duration-300"
          >
            <i className="fab fa-linkedin text-xl"></i>
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-lg transition-all duration-300"
          >
            <i className="fab fa-github text-xl"></i>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="/" className="inline-block">
          <div className="w-1 h-8 bg-blue-600 relative">
            <div className="absolute bottom-0 -left-1 w-3 h-3 border-r-2 border-b-2 border-blue-600 transform rotate-45"></div>
          </div>
        </a>
      </div>
    </section>
  );
}

export default Countdown;
