import { VideoGrid } from '../components/home/VideoGrid';

export function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section id="home" className="bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            IF YOU BUILD IT YOU CAN GO
          </h1>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoGrid />
        </div>
      </section>

      {/* Get Featured Section */}
      <section id="get-featured" className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Share Your Story
          </h2>
          <p className="text-lg text-gray-600 text-center mb-8">
            We're always looking for authentic stories about mobile living. Whether you're in a van,
            bus, RV, or something completely unique, we'd love to hear from you and potentially
            feature your journey on our channel.
          </p>
          <div className="bg-white rounded-lg shadow-md p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-4 py-2 border"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-4 py-2 border"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  id="location"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-4 py-2 border"
                  placeholder="Where are you based?"
                />
              </div>

              <div>
                <label htmlFor="dwelling_type" className="block text-sm font-medium text-gray-700">
                  Type of Dwelling
                </label>
                <select
                  id="dwelling_type"
                  name="dwelling_type"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-4 py-2 border"
                >
                  <option>Van</option>
                  <option>School Bus</option>
                  <option>RV</option>
                  <option>Truck</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="story" className="block text-sm font-medium text-gray-700">
                  Your Story
                </label>
                <textarea
                  id="story"
                  name="story"
                  rows={6}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-4 py-2 border"
                  placeholder="Tell us about your mobile dwelling journey..."
                />
              </div>

              <div>
                <label htmlFor="socials" className="block text-sm font-medium text-gray-700">
                  Social Media (optional)
                </label>
                <input
                  type="url"
                  name="socials"
                  id="socials"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm px-4 py-2 border"
                  placeholder="Instagram, TikTok, YouTube, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Photos (2 required: exterior and interior)
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Exterior Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-yellow-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Interior Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-yellow-500"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-yellow-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Submit Your Story
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Rigs for Sale Section */}
      <section id="rigs-for-sale" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Mobile Dwellings Marketplace
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            Browse unique mobile dwellings for sale from our community
          </p>
          <div className="text-center text-gray-500">
            <p>Marketplace listings will appear here once approved by our team.</p>
          </div>
        </div>
      </section>

      {/* Sell Your Rig Section */}
      <section id="sell-your-rig" className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            List Your Rig for Sale
          </h2>
          <p className="text-lg text-gray-600 text-center mb-8">
            Showcase your mobile dwelling to our engaged community. List it here while handling the
            actual sale through your preferred marketplace (Craigslist, Facebook, etc.).
          </p>
          <div className="bg-white rounded-lg shadow-md p-8">
            <p className="text-center text-gray-500 py-8">
              Listing form will be fully functional once connected to Supabase backend.
            </p>
          </div>
        </div>
      </section>

      {/* Skoolie Support Section */}
      <section id="skoolie-support" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get Personalized Guidance for Your Skoolie Conversion
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our Patreon community for exclusive support, detailed build guides, and one-on-one
              advice from experienced skoolie builders.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="text-2xl font-bold text-gray-900">Chuck Cassady</h3>
                <p className="text-gray-600">Professional Builder</p>
              </div>
              <p className="text-gray-600">
                With over 15 years of experience in bus conversions, Chuck brings professional-level
                expertise to help you tackle even the most complex build challenges.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="text-2xl font-bold text-gray-900">Justin Smith</h3>
                <p className="text-gray-600">DIY Enthusiast</p>
              </div>
              <p className="text-gray-600">
                Justin built his own skoolie from scratch and understands the amateur perspective.
                He's here to help you navigate your build as a fellow DIYer.
              </p>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://patreon.com/mobiledwellings"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary hover:bg-yellow-500 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              Join Skoolie Support on Patreon
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-900 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">About Mobile Dwellings</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Mobile Dwellings is a platform dedicated to sharing authentic stories about people
              who've chosen to live life on the road. Through intimate video portraits, we explore
              the reality of mobile living—the freedom, the challenges, and the incredible
              community that comes with it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Justin', role: 'Founder & Creator' },
              { name: 'Landon', role: 'Videographer' },
              { name: 'Madhu', role: 'Editor' },
              { name: 'Felicia', role: 'Community Manager' },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
