import TabWidget from "@/components/TabWidget";
import Gallery from "@/components/Gallery";

export default function Home() {
  const galleryImages = [
    "/gallery-image-1.svg",
    "/gallery-image-2.svg",
    "/gallery-image-3.svg",
  ];

  return (
    <main className="min-h-screen bg-[#1A1C20] text-white">
      <div className="max-w-7xl mx-auto md:grid md:grid-cols-2 gap-8 px-8 py-8">
        {/* Left half (empty on laptop screens) */}
        <div className="hidden md:block" />

        {/* Right half: focus on the two widgets */}
        <div className="flex flex-col space-y-8">
          <TabWidget
            tabs={["About Me", "Experiences", "Recommended"]}
            defaultTab="About Me"
            className=""
          >
            <div>
              <p className="text-gray-300">
                Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
              </p>
              <p className="text-gray-300 mt-4">
                I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters—Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
              </p>
            </div>

            <div>
              <p className="text-gray-300">My professional experiences include:</p>
              <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2">
                <li>3 years at Salesforce as a Sales Representative</li>
                <li>5 years at Oracle in Business Development</li>
                <li>2 years at Microsoft as a Junior Sales Associate</li>
              </ul>
            </div>

            <div>
              <p className="text-gray-300">Recommended resources and contacts:</p>
              <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2">
                <li>Salesforce CRM Documentation</li>
                <li>Sales Strategy Playbook</li>
                <li>Regional Team Contact Directory</li>
              </ul>
            </div>
          </TabWidget>

          <Gallery images={galleryImages} />
        </div>
      </div>
    </main>
  );
}
