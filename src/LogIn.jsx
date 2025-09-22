import axios from "axios";
import { MarksContext } from "./MarksContext";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

function LogIn() {
  const navigate = useNavigate();
  const { initializeVariable } = useContext(MarksContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePostClick = async () => {
    setLoading(true);
    try {
      // http://192.168.0.136:5000/login
      // https://api.bsdvue.com:5000/login
      //  https://36f6-73-83-200-52.ngrok-free.app
      const response = await axios.post(`http://192.168.0.136:5000/login`, {
        username: username,
        password: password,
      });
      initializeVariable(response.data);
      navigate("/grades");
    } catch (error) {
      if (error.response) {
        setErrorMessage(error.response.data.error);
      } else {
        console.log(error);
        setErrorMessage("An error occurred. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && isValid()) {
      handlePostClick();
    }
  };

  const isValid = () => {
    return username !== "" && password !== "";
  };

  return (
    <div className="w-full min-h-screen h-full flex flex-col items-center py-20 gap-4 bg-gray-100 dark:bg-gray-900 dark:text-white">
      <h1 className="text-5xl font-medium">BSD Vue</h1>
      <div className="flex gap-2 dark:text-gray-300">
        <span>Powered by</span>
        <a
          className="flex items-center gap-1"
          href="https://www.waenvisiontech.org/"
          target="_blank"
        >
          <img src="ET.png" className="h-5" />
          <span className="font-mono flex items-start">
            Envision
            <span className="text-blue-600">Tech</span>
            <span className="font-sans text-xs">™</span>
          </span>
        </a>
      </div>
      <div className="w-fit flex flex-col gap-4">
        <div className="flex flex-col items-start gap-8 bg-white dark:bg-gray-800 p-8 rounded-lg">
          <InputField
            name={"username"}
            placeholder={"s-example"}
            handleChange={(e) => setUsername(e.target.value)}
            handleKeyDown={handleKeyDown}
          />
          <InputField
            name={"password"}
            placeholder={"s#example"}
            handleChange={(e) => setPassword(e.target.value)}
            handleKeyDown={handleKeyDown}
          />
          <button
            className={`px-4 py-2 rounded-lg text-white font-semibold text-sm transition-all 
            ${
              isValid()
                ? "bg-blue-500 dark:bg-indigo-700 shadow-md active:scale-95"
                : "bg-gray-400 cursor-default dark:bg-gray-600"
            }`}
            onClick={handlePostClick}
            disabled={!isValid() || loading} // Disable during loading
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="lightblue"
                    strokeWidth="10"
                    strokeDasharray="251.2"
                    strokeDashoffset="50"
                  />
                </svg>
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </div>

        {errorMessage !== null && (
          <div className="w-full bg-red-300 dark:bg-red-600 rounded-lg px-8 py-2 border-2 border-red-700 dark:border-red-400 flex justify-center">
            <p className="text-red-700 dark:text-red-300 text-sm">
              {errorMessage}
            </p>
          </div>
        )}
      </div>

      <p className="text-gray-500 text-sm">
        Use your StudentVue login credentials
      </p>
    </div>
  );
}

function InputField({ name, placeholder, handleChange, handleKeyDown }) {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="flex flex-col gap-1 w-full">
      <h3 className="font-semibold uppercase tracking-wide text-xs">{name}</h3>
      <div className="flex gap-1 items-center rounded-md px-2 py-1 font-light shadow border dark:border-gray-600 group focus-within:border-blue-400">
        <input
          className="w-full outline-none dark:bg-gray-800"
          placeholder={placeholder}
          name={name}
          onChange={handleChange}
          type={showPass ? "username" : name}
          onKeyDown={handleKeyDown}
        />
        {name === "password" && (
          <button onClick={() => setShowPass(!showPass)}>
            <img
              className="h-6 object-contain opacity-20"
              src={showPass ? "hide-dark.png" : "view-dark.png"}
            />
          </button>
        )}
      </div>
    </div>
  );
}

export default LogIn;
