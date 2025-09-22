import { useState, useEffect, useRef, useContext } from "react";
import calcGrade from "./calcGrade";
import Assignment from "./Assignment";
import { useParams, useSearchParams } from "react-router-dom";
import { MarksContext } from "./MarksContext";
import pickHex from "./pickHex";
import { use } from "react";
import { useInView } from "react-intersection-observer";
import categoryColors from "./colors";

export default function Grades() {
  const { grade } = useParams();

  const { globalVariable, marks, setMarks, reportPeriod } =
    useContext(MarksContext);
  const index = grade - 1;

  const [editing, setEditing] = useState(false);

  if (!globalVariable) {
    window.location.replace("/login");
    return null;
  }

  useEffect(() => {}, [marks]);

  function setScale(newScale) {
    let newMarks = marks.map((period) =>
      period.map((mark) =>
        mark === marks[reportPeriod][index]
          ? { ...mark, isScale100: newScale }
          : mark
      )
    );

    setMarks(newMarks);

    sessionStorage.setItem("marks", JSON.stringify(newMarks));
  }

  function addAssignment() {
    let newMarks = marks.map((period, i) =>
      i === reportPeriod
        ? period.map((mark) =>
            mark === marks[reportPeriod][index]
              ? {
                  ...marks[reportPeriod][index],
                  assignments: [
                    {
                      id: marks[reportPeriod][index].assignments.length,
                      name: "New Assignment",
                      category: Object.keys(
                        marks[reportPeriod][index].categories
                      )[0],
                      points: null,
                      possible: 10,
                      deleted: false,
                      notes: "",
                    },
                    ...marks[reportPeriod][index].assignments,
                  ],
                }
              : mark
          )
        : period
    );

    setMarks(newMarks);

    sessionStorage.setItem("marks", JSON.stringify(newMarks));
  }

  function updateMarks(aID, key, value) {
    let newMarks = marks.map((period, i) =>
      i === reportPeriod
        ? period.map((mark) =>
            mark === marks[reportPeriod][index]
              ? {
                  ...marks[reportPeriod][index],
                  assignments: marks[reportPeriod][index].assignments.map(
                    (assignment) =>
                      assignment.id === aID
                        ? { ...assignment, [key]: value }
                        : assignment
                  ),
                }
              : mark
          )
        : period
    );

    setMarks(newMarks);

    sessionStorage.setItem("marks", JSON.stringify(newMarks));
  }

  const x = calcGrade(
    marks[reportPeriod][index],
    marks[reportPeriod][index].isScale100
  );
  const thing = 0.4;

  const { ref, inView } = useInView({
    threshold: 1,
  });

  const getMiddleCard = () => {
    const container = containerRef.current;
    const assignments = container.querySelectorAll(".assignment-card");
    const viewportCenter = window.innerHeight / 2;
    let closestCard = null;
    let closestDistance = Infinity;

    assignments.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = (rect.top + rect.bottom) / 2;
      const distance = Math.abs(viewportCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestCard = card;
      }
    });

    return closestCard;
  };

  const handleToggleEditing = () => {
    const middleCard = getMiddleCard();
    const oldTop = middleCard.getBoundingClientRect().top;

    setEditing(!editing);

    setTimeout(() => {
      const newTop = middleCard.getBoundingClientRect().top;
      window.scrollBy(0, newTop - oldTop);
    }, 0);
  };

  const containerRef = useRef(null);

  const [showCategories, setShowCategories] = useState(true);

  const [mobileSize, setMobileSize] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;

      setMobileSize(width <= 640);
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-gray-100 dark:bg-gray-900 flex flex-col items-center px-8 py-10 gap-2 dark:text-white">
      <div className="flex items-center gap-2 z-40 relative">
        <div className="absolute sm:left-auto sm:-translate-x-8 -translate-x-4">
          <a href="/grades/">
            <svg
              viewBox="0 0 24 24"
              className="w-10 h-10 mr-4 icon-arrow-thick-left-circle"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                className="fill-blue-500 dark:fill-indigo-600"
              ></circle>
              <path
                fill="white"
                d="M12 10h5a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5v2a1 1 0 0 1-1.7.7l-4-4a1 1 0 0 1 0-1.4l4-4A1 1 0 0 1 12 8v2z"
              ></path>
            </svg>
          </a>
        </div>
        <h1 className="sm:text-5xl text-4xl font-light text-center px-8">
          {marks && marks[reportPeriod][index].name}
        </h1>
      </div>

      <div
        className="flex items-center sticky top-0 z-30 w-[calc(100%+20px)] rounded-none sm:w-auto sm:px-16 sm:rounded-b-full bg-gray-100 dark:bg-gray-900 justify-center"
        id="stickyElement"
      >
        <h2
          className="text-7xl font-normal py-4 px-6"
          style={{
            color: pickHex(
              ((marks[reportPeriod][index].isScale100 ? x : x * 27) / 100 -
                thing) /
                (1 - thing)
            ),
          }}
        >
          {marks &&
            calcGrade(
              marks[reportPeriod][index],
              marks[reportPeriod][index].isScale100
            )}
        </h2>

        {!inView && (
          <button
            className="w-12 h-12 flex justify-center rounded-full relative group"
            onClick={handleToggleEditing}
          >
            <div className="flex bg-blue-500 dark:bg-indigo-600 rounded-full relative z-50 h-12 w-12 justify-center group-hover:bg-blue-600 dark:group-hover:bg-indigo-700 group-active:translate-x-1 group-active:translate-y-1">
              <svg viewBox="0 0 24 20" className="w-8 icon-edit">
                <path
                  className="fill-blue-300"
                  d="M4 14a1 1 0 0 1 .3-.7l11-11a1 1 0 0 1 1.4 0l3 3a1 1 0 0 1 0 1.4l-11 11a1 1 0 0 1-.7.3H5a1 1 0 0 1-1-1v-3z"
                ></path>
              </svg>
            </div>
            <div className="group-active:invisible w-[51px] h-[51px] absolute inset-0 z-0 bg-slate-500 dark:bg-slate-600 rounded-full translate-x-px translate-y-px"></div>
          </button>
        )}
      </div>

      <div className="flex flex-col items-center gap-10">
        <div
          className={`flex flex-wrap gap-x-2 gap-y-4 w-full ${
            mobileSize ? "justify-between" : "justify-center"
          } relative`}
          ref={ref}
        >
          <ActionButton
            svg={
              <svg
                viewBox="0 0 24 24"
                className="w-6 icon-edit fill-blue-700 dark:fill-indigo-300"
              >
                <path d="M4 14a1 1 0 0 1 .3-.7l11-11a1 1 0 0 1 1.4 0l3 3a1 1 0 0 1 0 1.4l-11 11a1 1 0 0 1-.7.3H5a1 1 0 0 1-1-1v-3z"></path>
              </svg>
            }
            handleClick={() => setEditing(!editing)}
            name={
              mobileSize
                ? "Edit"
                : editing
                ? "Exit Edit Mode"
                : "Enter Edit Mode"
            }
          />

          <ActionButton
            svg={
              <svg
                viewBox="0 0 24 24"
                className="w-6 fill-blue-700 dark:fill-indigo-300"
              >
                <path d="M11 6.39L6.32 7.95a1 1 0 0 1-.64 0l-3-1a1 1 0 0 1 .64-1.9l2.68.9 5-1.67V3a1 1 0 0 1 2 0v1.28l5 1.67 2.68-.9a1 1 0 0 1 .64 1.9l-3 1a1 1 0 0 1-.64 0L13 6.39V18c0 1.1.9 2 2 2h1v2H8v-2h1a2 2 0 0 0 2-2V6.39z"></path>
                <path d="M17.05 6.68a1 1 0 0 1 1.9 0l3 9a1 1 0 0 1-.4 1.15A6.36 6.36 0 0 1 18 18c-1.2 0-2.4-.4-3.55-1.17a1 1 0 0 1-.4-1.15l3-9zM19.61 15L18 10.16 16.39 15h3.22zM5.05 6.68a1 1 0 0 1 1.9 0l3 9a1 1 0 0 1-.4 1.15A6.36 6.36 0 0 1 6 18c-1.2 0-2.4-.4-3.55-1.17a1 1 0 0 1-.4-1.15l3-9zM7.61 15L6 10.16 4.39 15H7.6z"></path>
              </svg>
            }
            handleClick={() =>
              setScale(marks ? !marks[reportPeriod][index].isScale100 : false)
            }
            name={mobileSize ? "Scale" : "Toggle Grade Scale"}
          />

          <ActionButton
            svg={
              <svg
                viewBox="0 0 22 24"
                className="w-6 fill-blue-700 dark:fill-indigo-300"
              >
                <path d="M8.52 7.11a5.98 5.98 0 0 1 8.98 2.5 1 1 0 1 1-1.83.8 4 4 0 0 0-5.7-1.86l.74.74A1 1 0 0 1 10 11H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1.7-.7l.82.81zm5.51 8.34l-.74-.74A1 1 0 0 1 14 13h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1.7.7l-.82-.81A5.98 5.98 0 0 1 6.5 14.4a1 1 0 1 1 1.83-.8 4 4 0 0 0 5.7 1.85z"></path>
              </svg>
            }
            handleClick={() => {
              setMarks((prevMarks) => {
                let newMarks = prevMarks.map((period, j) =>
                  j === reportPeriod
                    ? period.map((mark, i) =>
                        i === index ? globalVariable[reportPeriod][index] : mark
                      )
                    : period
                );

                sessionStorage.setItem("marks", JSON.stringify(newMarks));
                return [...newMarks];
              });
            }}
            name={mobileSize ? "Reset" : "Reset Grades"}
          />
        </div>

        <hr className="border -my-3 w-full rounded-full" />

        <div className="flex flex-col gap-4 items-center">
          {Object.keys(marks[reportPeriod][index].categories).length > 1 && (
            <CategoryDropdown course={marks[reportPeriod][index]} />
          )}

          <div className="w-fit flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-xl">Assignments</h2>
              <button onClick={addAssignment}>
                <svg viewBox="0 0 24 24" className="w-7 sm:w-6">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    className="fill-blue-500 dark:fill-indigo-600 hover:fill-blue-600 dark:hover:fill-indigo-700"
                  ></circle>
                  <path
                    fill="white"
                    d="M13 11h4a1 1 0 0 1 0 2h-4v4a1 1 0 0 1-2 0v-4H7a1 1 0 0 1 0-2h4V7a1 1 0 0 1 2 0v4z"
                  ></path>
                </svg>
              </button>
            </div>

            <p className="sm:hidden text-sm text-gray-600 font-semibold">
              Tap on an assignment for additional info
            </p>
            <div
              ref={containerRef}
              className="flex flex-col gap-6 border-separate rounded-b-md"
            >
              {marks &&
                marks[reportPeriod][index].assignments
                  .filter((assignment) => !assignment.deleted)
                  .map((assignment) => {
                    return (
                      <div
                        key={assignment.id}
                        className={`assignment-card ${assignment.name}`}
                      >
                        <Assignment
                          key={assignment.id}
                          categories={Object.keys(
                            marks[reportPeriod][index].categories
                          )}
                          updateMarks={updateMarks}
                          assignment={assignment}
                          marks={marks[reportPeriod][index]}
                          editing={editing}
                        />
                      </div>
                    );
                  })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryDropdown({ course }) {
  const [showCategories, setShowCategories] = useState(true);

  const [catSums, weightedSum, totalWeight] = calcGrade(course, true, false);
  let isDark = localStorage.theme === "dark";

  return (
    <div
      className="flex flex-col gap-4 w-full bg-white dark:bg-gray-800 p-5 sm:p-8 rounded-lg transition-all cursor-pointer hover:bg-black hover:bg-opacity-5 dark:hover:bg-gray-700 "
      onClick={() => setShowCategories(!showCategories)}
    >
      <div className="flex justify-between">
        <h3 className="font-semibold text-lg">Categories</h3>
        <button>
          <svg
            viewBox="0 0 24 24"
            className={`w-8 hover:fill-gray-500 icon-cheveron-down dark:fill-white ${
              showCategories ? "rotate-180" : "rotate-0 -translate-y-px"
            }`}
          >
            <path d="M15.3 10.3a1 1 0 0 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 1.4-1.4l3.3 3.29 3.3-3.3z"></path>
          </svg>
        </button>
      </div>
      {/* {categoryColors.map(([fg, bg]) => (
        <div
          style={{
            backgroundColor: bg,
            color: fg,
            // opacity: 0.8,
          }}
          className="font-bold uppercase text-xs tracking-wide px-2 py-1 rounded-full"
        >
          Testing
        </div>
      ))} */}

      {showCategories &&
        Object.entries(course.categories).map(([key, value], index) => {
          const cat = catSums[key];
          const perc = cat.possible
            ? Math.round((cat.points / catSums[key].possible) * 100)
            : null;

          return (
            <div className="relative" key={key}>
              <div className="absolute inset-0 w-full h-full bg-gray-100 dark:bg-gray-900 rounded-full"></div>

              {perc !== null && (
                <div
                  className={`text-xs absolute h-full z-10 w-[${perc}%] whitespace-nowrap uppercase tracking-wide px-3 py-2 font-semibold rounded-full justify-between flex`}
                  style={{
                    backgroundColor:
                      categoryColors[isDark ? "dark" : "light"][
                        index % categoryColors["light"].length
                      ][0],
                    color:
                      categoryColors[isDark ? "dark" : "light"][
                        index % categoryColors["light"].length
                      ][1],
                    width: `${perc}%`,
                  }}
                ></div>
              )}
              <div
                className="relative z-10 px-3 py-1 flex justify-between text-xs uppercase tracking-wide"
                style={{
                  color:
                    categoryColors[isDark ? "dark" : "light"][
                      index % categoryColors["light"].length
                    ][1],
                }}
              >
                <span className="font-semibold">
                  {key.length > 20 ? `${key.slice(0, 15).trim()}...` : key}
                </span>
                <span className="relative">
                  <b>{perc || "N/A"}%</b> ({Math.round(parseFloat(cat.points))}/
                  {Math.round(parseFloat(cat.possible))})
                </span>
              </div>
            </div>
          );
        })}
    </div>
  );
}

function ActionButton({ svg, handleClick, name }) {
  return (
    <button
      className="flex gap-1 px-4 py-2 rounded-full bg-blue-500 dark:bg-indigo-600 text-white font-semibold shadow active:shadow-none items-center"
      onClick={handleClick}
    >
      <p className="uppercase tracking-wide text-xs">{name}</p>
      {svg}
    </button>
  );
}
