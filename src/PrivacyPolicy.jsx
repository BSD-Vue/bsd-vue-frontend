export default function PrivacyPolicy() {
  return (
    <div className="w-full flex justify-center lg:p-12 md:p-10 p-8 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-[75ch] lg:p-12 md:p-10 p-8 bg-white dark:bg-gray-800 dark:text-gray-300 shadow-lg rounded-lg flex flex-col gap-8">
        <div className="flex flex-col">
          <div className="flex flex-col gap-2 items-start">
            <button
              className="uppercase text-sm font-semibold text-blue-600 dark:text-indigo-600 mb-4"
              onClick={() => window.location.replace("/")}
            >
              ← Go back
            </button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-500 mb-4 dark:text-gray-400">
              Last Updated: <span className="font-medium">1/29/2025</span>
            </p>
          </div>

          <p>
            Welcome to <span className="font-semibold">BSD Vue</span> (“we,”
            “our,” or “us”). Your privacy is important to us. This Privacy
            Policy explains what information we collect and how we use it.
          </p>
        </div>

        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              What Information Do We Collect?
            </h2>
            <p>
              We do not collect, store, or log any data, metrics, or personally
              identifiable information. When you log in, your credentials are
              used only to send a direct request to StudentVue, and they are
              never stored, saved, or shared beyond that request.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              How Do We Keep Your Data Secure?
            </h2>
            <p>
              All login requests are sent securely using HTTPS encryption to
              prevent interception. Since no data is stored, there is no risk of
              unauthorized access to your information.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Third-Party Services
            </h2>
            <p>
              We do not use cookies, tracking technologies, or third-party
              analytics services that collect personal data.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Your Privacy Rights
            </h2>
            <p>
              Since we do not collect any personal data, there is no data to
              request, modify, or delete. If you have any questions about this
              policy, feel free to contact us at{" "}
              <span className="font-semibold">support@bsd405.org</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated revision date.
            </p>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400">
          By using our website, you agree to this policy.
        </p>
      </div>
    </div>
  );
}
