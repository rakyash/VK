import React from "react";

const About = () => {
  return (
    <div className="pt-44 p-8 max-w-4xl mx-auto space-y-6" data-aos="fade-up">
      <h2
        className="text-4xl font-bold mb-4 text-gray-700 text-center"
        data-aos="zoom-in"
      >
        About VK Films
      </h2>

      <p className="text-gray-700 leading-relaxed" data-aos="fade-right">
        <strong>VK Films</strong> isn’t just a name — it’s a vision rooted in
        passion, creativity, and emotion. “VK” stands for more than initials; it
        reflects a commitment to <strong>Visual Keepsakes</strong> — timeless
        frames that hold stories, emotions, and memories you'll cherish forever.
      </p>

      <p className="text-gray-700 leading-relaxed" data-aos="fade-left">
        Drawing inspiration from the world around us, VK Films captures the soul
        of every celebration — from the sacred vows of a wedding to the joy of
        pre-wedding moments and grand events. Every shot we take is guided by
        heart, culture, and an eye for timeless beauty.
      </p>

      {/* <div className="border-t pt-6" data-aos="zoom-in-up">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          💫 What VK Films Stands For:
        </h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>
            <strong>V for Vision:</strong> Seeing beyond the moment to capture
            raw emotion and natural beauty.
          </li>
          <li>
            <strong>K for Keepsake:</strong> Creating memories that live beyond
            the frame.
          </li>
        </ul>
      </div> */}

      <p className="text-gray-700 leading-relaxed" data-aos="fade-up">
        Our icon is more than design — it symbolizes elegance and meaning. The
        lotus held gently in the icon speaks to charm and new beginnings, while
        its abstract elements embrace modern aesthetics with traditional roots.
        Much like the films we create — graceful, powerful, and deeply personal.
      </p>

      <p className="text-gray-700 leading-relaxed" data-aos="fade-up">
        With VK Films, you're not just getting a photographer or a filmmaker —
        you're partnering with artists who care deeply about your story. We
        blend cinematic style with authenticity to turn your fleeting moments
        into everlasting treasures.
      </p>

      {/* Photographer Details Section */}
      <div className="border-t pt-6" data-aos="fade-up">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          📸 About the Photographer
        </h3>
        <p className="text-gray-700 leading-relaxed mb-2">
          With over a <b>3+</b> of professional experience, our lead
          photographer is certified in Advanced Wedding & Event Photography from
          internationally recognized institutions.
        </p>
        <p className="text-gray-700 leading-relaxed mb-2">
          Specializing in cinematic storytelling and candid photography, they
          bring a deep understanding of visual composition, lighting, and
          post-production to every project.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Their passion for capturing authentic emotions and timeless beauty
          makes every frame a lasting memory.
        </p>
      </div>
    </div>
  );
};

export default About;
