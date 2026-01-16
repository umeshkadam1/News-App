import Wrapper from "./Wrapper";

const Footer = () => {
  return (
    <div className="bg-base-200 mt-10">
      <Wrapper>
        <footer>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 p-10 text-base-content">
            {/* App Info */}
            <div>
              <svg
                width="50"
                height="50"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="fill-current text-primary"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                <path
                  d="M12 5l7 3.5v7c0 3.5-2.4 6.8-5.7 8.3C10.6 22.3 8 19 8 15.5v-7L12 5z"
                  fill="white"
                  opacity="0.3"
                />
              </svg>

              <h2 className="text-lg font-semibold mb-2 mt-2.5">UK News App</h2>
              <p className="text-sm opacity-70">
                Stay updated with the latest headlines, breaking news, and
                trending stories from India and around the world.
              </p>
            </div>

            {/* Categories */}
            <div>
              <h3 className="footer-title">Categories</h3>
              <ul className="space-y-1 text-sm">
                <li>Business</li>
                <li>Technology</li>
                <li>Health</li>
                <li>Sports</li>
                <li>Science</li>
              </ul>
            </div>

            {/* Regions */}
            <div>
              <h3 className="footer-title">Regions</h3>
              <ul className="space-y-1 text-sm">
                <li>India</li>
                <li>United States</li>
                <li>United Kingdom</li>
                <li>Global</li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="footer-title">Legal</h3>
              <ul className="space-y-1 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Use</li>
                <li>
                  Powered by{" "}
                  <a
                    href="https://newsapi.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-hover"
                  >
                    NewsAPI.org
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-base-300 py-6 text-center text-sm text-base-content/60">
            © {new Date().getFullYear()} UK News App. All rights reserved. Made
            with ❤️ for news readers.
          </div>
        </footer>
      </Wrapper>
    </div>
  );
};

export default Footer;

