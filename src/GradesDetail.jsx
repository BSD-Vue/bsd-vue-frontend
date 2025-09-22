import { useState, useEffect, useRef, useContext } from "react";
import calcGrade from "./calcGrade";
import { MarksContext } from "./MarksContext";
import Toggle from "./Toggle";
import { useNavigate } from "react-router-dom";
import pickHex from "./pickHex";
import DarkToggle from "./DarkMode";

function GradesDetail() {
  const navigate = useNavigate();
  const {
    globalVariable,
    marks,
    setMarks,
    logout,
    reportPeriod,
    setReportPeriod,
  } = useContext(MarksContext);

  if (!globalVariable) {
    window.location.replace("/login");
    return null;
  }

  const thing = 0.4;

  const [showReportDropdown, setShowReportDropdown] = useState(false);
  const reportPeriodMap = {
    0: "Q1",
    1: "S1",
    2: "Q3",
    3: "S2",
  };

  const down = (
    <svg
      viewBox="0 0 24 24"
      className={`w-8 -ml-1 ${showReportDropdown && "rotate-180"}`}
    >
      <path
        className="fill-black dark:fill-white"
        d="M15.3 10.3a1 1 0 0 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 1.4-1.4l3.3 3.29 3.3-3.3z"
      ></path>
    </svg>
  );

  return (
    <div className="flex flex-col gap-4 bg-gray-100 dark:bg-gray-900 dark:text-white">
      <div className="flex gap-4 p-4 w-full">
        <button
          className="bg-blue-500 dark:bg-indigo-600 rounded-full px-4 py-2 w-fit uppercase text-xs text-white font-semibold"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </button>
        <DarkToggle />
      </div>

      <div className="w-full min-h-screen flex flex-col gap-4 pb-10">
        <div className="flex flex-col items-center gap-6 dark:bg-gray-900">
          <button
            className="flex gap-4 items-center"
            onClick={() => setShowReportDropdown(!showReportDropdown)}
          >
            <h1 className="text-3xl font-semibold flex items-center">
              Gradebook
            </h1>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-0">
                <span className="font-semibold">
                  {reportPeriodMap[reportPeriod]}
                </span>
                {down}
              </div>
              {showReportDropdown && (
                <div className="absolute translate-y-8 bg-white dark:bg-gray-800 border rounded-md overflow-clip flex flex-col w-fit">
                  {["Quarter 1", "S1 Final", "Quarter 3", "S2 Final"].map(
                    (item, index) => (
                      <div
                        key={index}
                        onClick={(e) => {
                          setShowReportDropdown(false);
                          setReportPeriod(index);

                          sessionStorage.setItem(
                            "reportPeriod",
                            JSON.stringify(index)
                          );
                          e.stopPropagation();
                        }}
                        className="py-1.5 px-6 text-xs uppercase tracking-wide dark:hover:bg-gray-700 hover:bg-black hover:bg-opacity-5"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </button>

          <div className="w-fit flex flex-col gap-5">
            {marks &&
              marks[reportPeriod].map((course, index) => {
                const x = calcGrade(
                  course,
                  marks[reportPeriod][index].isScale100
                );
                return (
                  <a
                    className="cursor-pointer group"
                    href={`/grades/${index + 1}`}
                    key={index}
                  >
                    <div className="flex justify-between p-5 shadow-md active:shadow-none bg-white dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg gap-8 hover:bg-black hover:bg-opacity-5">
                      <div className="flex flex-col gap-2">
                        <h2 className="text-lg font-light group-hover:underline">
                          {course.name}
                        </h2>
                        <p className="text-[10px] uppercase tracking-wide">
                          {course.missing} Missing Assignments
                        </p>
                      </div>

                      <div className="flex flex-col">
                        <h3
                          className="text-lg font-base"
                          style={{
                            color:
                              x == "N/A"
                                ? null
                                : pickHex(
                                    ((marks[reportPeriod][index].isScale100
                                      ? x
                                      : x * 27) /
                                      100 -
                                      thing) /
                                      (1 - thing)
                                  ),
                          }}
                        >
                          {marks &&
                            calcGrade(
                              course,
                              marks[reportPeriod][index].isScale100
                            )}
                        </h3>
                      </div>
                    </div>
                  </a>
                );
              })}
          </div>
          <button
            className="text-red-700 uppercase text-xs font-semibold"
            onClick={() => {
              setMarks([...globalVariable]);
              sessionStorage.setItem("marks", JSON.stringify(globalVariable));
            }}
          >
            Reset Grades
          </button>
        </div>
      </div>
    </div>
  );
}

export default GradesDetail;
