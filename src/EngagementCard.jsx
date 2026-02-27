import React, { useState, useEffect } from "react";

const EngagementCard = () => {
  const [language, setLanguage] = useState("en");
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const eventDate = new Date("March 6, 2026 12:00:00").getTime();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- Calendar Links ---------------- */

  const eventStart = "20260306T120000";
  const eventEnd = "20260306T133000";

  const googleCalendarLink = `https://www.google.com/calendar/render?action=TEMPLATE&text=Deepika%20%26%20Naresh%20Engagement&dates=${eventStart}/${eventEnd}&details=Engagement%20Ceremony%20at%20SV%20Mahal%2C%20Katpadi&location=SV%20Mahal%2C%20Katpadi%2C%20Vellore`;

  const outlookCalendarLink = `https://outlook.live.com/calendar/0/deeplink/compose?subject=Deepika%20%26%20Naresh%20Engagement&startdt=2026-03-06T12:00:00&enddt=2026-03-06T13:30:00&body=Engagement%20Ceremony%20at%20SV%20Mahal&location=SV%20Mahal%2C%20Katpadi%2C%20Vellore`;

  const downloadICS = () => {
    const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20260306T120000
DTEND:20260306T133000
SUMMARY:Deepika & Naresh Engagement
DESCRIPTION:Engagement Ceremony at SV Mahal, Katpadi
LOCATION:SV Mahal, Katpadi, Vellore
END:VEVENT
END:VCALENDAR
    `;

    const blob = new Blob([icsContent], { type: "text/calendar" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Deepika-Naresh-Engagement.ics";
    link.click();
  };

  const content = {
    en: {
      title: "Engagement Invitation",
      message:
        "With the blessings of our elders, we invite you and your family to attend the engagement ceremony.",
      date: "06 March 2026",
      time: "Friday • 12:00 PM – 1:30 PM",
      venue: "SV Mahal, Katpadi, Vellore – 632007",
    },
    ta: {
      title: "நிச்சயதார்த்த அழைப்பிதழ்",
      message:
        "மூத்தோர்களின் ஆசீர்வாதத்துடன் தாங்கள் குடும்பத்துடன் கலந்து கொண்டு நிச்சயதார்த்த விழாவை சிறப்பிக்க அன்புடன் அழைக்கிறோம்.",
      date: "06 மார்ச் 2026",
      time: "வெள்ளிக்கிழமை • 12:00 PM – 1:30 PM",
      venue: "எஸ்.வி மஹால், காட்பாடி, வேலூர் – 632007",
    },
  };

  return (
    <div className=" h-full md:h-screen flex items-center justify-center px-4 bg-[#f4efe9]">

      <div className="relative w-full max-w-lg bg-white border border-[#d8c7b5] shadow-xl px-8 py-7 text-center  md:mt-2  mb-2 mt-5">

       {/* Inner Border Frame */}
<div className="absolute inset-3 border border-[#e8ded4] pointer-events-none" />

        {/* Language Toggle */}
        <div className="absolute top-3 right-3 p-2">
          <button
            onClick={() => setLanguage(language === "en" ? "ta" : "en")}
            className="text-[10px] border border-[#d4af37] px-2 py-1 text-[#7a2e3a] hover:bg-[#d4af37] hover:text-white transition"
          >
            {language === "en" ? "தமிழ்" : "English"}
          </button>
        </div>

        <p className="uppercase tracking-[4px] text-xs text-[#8c6b5a]">
          {content[language].title}
        </p>

        {/* Names */}
        <div className="mt-6">
          <h1 className="text-2xl md:text-4xl font-semibold text-[#7a2e3a]">
            Deepika
          </h1>

          <div className="my-2 flex items-center justify-center">
            <div className="w-8 h-[1px] bg-[#d4af37]" />
            <span className="mx-3 text-[#d4af37] text-lg">&</span>
            <div className="w-8 h-[1px] bg-[#d4af37]" />
          </div>

          <h1 className="text-2xl md:text-4xl font-semibold text-[#7a2e3a]">
            Naresh
          </h1>
        </div>

        {/* Message */}
        <p className="mt-5 text-base text-[#5a4a42] leading-relaxed px-2">
          {content[language].message}
        </p>

        {/* <div className="my-5 border-t border-[#e2d6ca]" /> */}
{/* Date & Venue Section */}
<div className="mt-8 pt-6 border-t border-[#e8ded4]">

  {/* Date */}
  <p className="text-xl font-semibold text-[#7a2e3a] tracking-wide">
    {content[language].date}
  </p>

  {/* Decorative Line */}
  {/* <div className="flex justify-center my-3">
    <div className="w-12 h-[2px] bg-[#d4af37]" />
  </div> */}

  {/* Time */}
  <p className="text-base text-[#5a4a42] tracking-wide">
    {content[language].time}
  </p>

  {/* Venue */}
  <p className="mt-4 text-base text-[#5a4a42] leading-relaxed px-4">
    {content[language].venue}
  </p>

</div>

        {/* Countdown */}
        <div className="mt-6 flex justify-between border-t border-[#e2d6ca] pt-4">
      {[
  { value: timeLeft.days, label: timeLeft.days === 1 ? "Day" : "Days" },
  { value: timeLeft.hours, label: timeLeft.hours === 1 ? "Hour" : "Hours" },
  { value: timeLeft.minutes, label: timeLeft.minutes === 1 ? "Minute" : "Minutes" },
  { value: timeLeft.seconds, label: timeLeft.seconds === 1 ? "Second" : "Seconds" },
].map((item, index) => (
  <div key={index} className="flex-1 text-center">
    <p className="text-2xl md:text-3xl font-bold text-[#7a2e3a]">
      {String(item.value).padStart(2, "0")}
    </p>
    <p className="text-xs tracking-widest text-[#8c6b5a] mt-1">
      {item.label}
    </p>
  </div>
))}
        </div>

    {/* Reminder Section */}
<div className="mt-6 border-t border-[#e2d6ca] pt-5">
  <p className="text-[10px] tracking-[3px] text-[#8c6b5a] mb-3 uppercase text-left">
    Set Reminder
  </p>

  <div className="flex gap-3">

    <a
      href={googleCalendarLink}
      target="_blank"
      rel="noreferrer"
      className="flex-1 border border-[#d4af37] py-2 text-sm text-[#7a2e3a] hover:bg-[#d4af37] hover:text-white transition text-center"
    >
      Add to Calendar
    </a>

    <a
      href="https://share.google/bB7wcc0c1psfzGW8h"
      target="_blank"
      rel="noreferrer"
      className="flex-1 border border-[#7a2e3a] py-2 text-sm text-[#7a2e3a] hover:bg-[#7a2e3a] hover:text-white transition text-center"
    >
      View Location
    </a>

  </div>
</div>

        {/* Location */}
       
<p className="mt-6 text-sm text-[#8c6b5a]">
  Contact:{" "}
  <a
    href="tel:8940281615"
    className="text-[#7a2e3a] font-semibold hover:underline"
  >
    8940281615
  </a>
</p>

        {/* Bottom Gold Line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37]" />

      </div>
    </div>
  );
};

export default EngagementCard;
