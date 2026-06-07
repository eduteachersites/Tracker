import React from "react";

interface StaticPageProps {
  type: "about" | "terms" | "privacy";
}

const StaticPages: React.FC<StaticPageProps> = ({ type }) => {
  const renderContent = () => {
    switch (type) {
      case "about":
        return (
          <div className="static-page">
            <h1>About The Tracker</h1>
            <div className="content">
              <p>
                The Tracker is a comprehensive personal progress tracking
                application designed to help you monitor and improve various
                aspects of your life across 33 different categories.
              </p>

              <h2>Features</h2>
              <ul>
                <li>Track progress across 33 life categories</li>
                <li>Add dated notes with a 100-word limit</li>
                <li>Calendar view for easy date-based navigation</li>
                <li>Export reports in multiple formats (TXT, HTML, PDF)</li>
                <li>Data import/export for backup and transfer</li>
                <li>Local storage - your data stays on your device</li>
              </ul>

              <h2>Categories</h2>
              <p>
                Our 33 categories cover all major areas of personal development
                including: Money, Exercise, Diet, Romance, Nature, Education,
                Reading, Writing, Business, Mental Health, Health, Budget,
                Travel, Work, Relationships, Family Life, Social Life, Character
                Development, Faith, Habits, and many more.
              </p>

              <h2>Privacy</h2>
              <p>
                All your data is stored locally on your device. We don't
                collect, store, or transmit any of your personal information to
                external servers.
              </p>
            </div>
          </div>
        );

      case "terms":
        return (
          <div className="static-page">
            <h1>Terms of Service</h1>
            <div className="content">
              <p>
                <strong>Last updated:</strong> {new Date().toLocaleDateString()}
              </p>

              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using The Tracker application, you accept and
                agree to be bound by the terms and provision of this agreement.
              </p>

              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily use The Tracker for
                personal, non-commercial transitory viewing only. This is the
                grant of a license, not a transfer of title.
              </p>

              <h2>3. Disclaimer</h2>
              <p>
                The materials on The Tracker are provided on an 'as is' basis.
                The Tracker makes no warranties, expressed or implied, and
                hereby disclaims and negates all other warranties including
                without limitation, implied warranties or conditions of
                merchantability, fitness for a particular purpose, or
                non-infringement of intellectual property or other violation of
                rights.
              </p>

              <h2>4. Limitations</h2>
              <p>
                In no event shall The Tracker or its suppliers be liable for any
                damages (including, without limitation, damages for loss of data
                or profit, or due to business interruption) arising out of the
                use or inability to use The Tracker, even if The Tracker or its
                authorized representative has been notified orally or in writing
                of the possibility of such damage.
              </p>

              <h2>5. Data Storage</h2>
              <p>
                All user data is stored locally on the user's device. The
                Tracker does not collect, store, or transmit personal data to
                external servers.
              </p>

              <h2>6. Modifications</h2>
              <p>
                The Tracker may revise these terms of service at any time
                without notice. By using this application, you are agreeing to
                be bound by the then current version of these terms of service.
              </p>
            </div>
          </div>
        );

      case "privacy":
        return (
          <div className="static-page">
            <h1>Privacy Policy</h1>
            <div className="content">
              <p>
                <strong>Last updated:</strong> {new Date().toLocaleDateString()}
              </p>

              <h2>1. Information We Collect</h2>
              <p>
                The Tracker operates entirely on your local device. We do not
                collect, store, or transmit any personal information to external
                servers.
              </p>

              <h2>2. Local Data Storage</h2>
              <p>
                All your notes, categories, and progress data are stored locally
                in your browser's storage. This data includes:
              </p>
              <ul>
                <li>Notes you create with dates and categories</li>
                <li>Timestamps of when notes were created or modified</li>
                <li>Your preferences and settings</li>
              </ul>

              <h2>3. Data Security</h2>
              <p>
                Since all data is stored locally on your device, the security of
                your data depends on your device's security measures. We
                recommend:
              </p>
              <ul>
                <li>Keeping your device secure with passwords/biometrics</li>
                <li>Regularly backing up your data using our export feature</li>
                <li>Being cautious when using shared or public devices</li>
              </ul>

              <h2>4. Data Sharing</h2>
              <p>
                We do not share, sell, or transmit your personal data to third
                parties. Your data remains entirely under your control.
              </p>

              <h2>5. Data Deletion</h2>
              <p>
                You can delete your data at any time using the "Clear All Data"
                feature in the Data Management section, or by clearing your
                browser's storage.
              </p>

              <h2>6. Cookies and Tracking</h2>
              <p>
                The Tracker does not use cookies or any tracking technologies.
                We do not monitor your usage patterns or collect analytics data.
              </p>

              <h2>7. Contact</h2>
              <p>
                If you have any questions about this Privacy Policy, please
                contact us through the application's feedback feature.
              </p>
            </div>
          </div>
        );

      default:
        return <div>Page not found</div>;
    }
  };

  return renderContent();
};

export default StaticPages;
