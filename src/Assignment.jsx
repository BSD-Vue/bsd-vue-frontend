import { useEffect, useState } from "react";
import { isValidAssignment, scoreNeeded } from "./calcGrade";
import { use } from "react";
import { parse } from "postcss";
import categoryColors from "./colors";

export default function Assignment({
  categories,
  updateMarks,
  assignment,
  marks,
  editing,
}) {
  const [name, setName] = useState(assignment.name);
  const [category, setCategory] = useState(assignment.category);
  const [points, setPoints] = useState(assignment.points);
  const [possible, setPossible] = useState(assignment.possible);
  const [notesVisible, setNotesVisible] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);

  let isDark = localStorage.theme === "dark";

  useEffect(() => {
    const newAssignment = marks.assignments.find((x) => assignment.id === x.id);

    if (!newAssignment) return;

    switch (true) {
      case newAssignment.name !== name:
        setName(newAssignment.name);
        break;
      case newAssignment.category !== category:
        setCategory(newAssignment.category);
        break;
      case newAssignment.points !== points:
        setPoints(newAssignment.points);
        break;
      case newAssignment.possible !== possible:
        setPossible(newAssignment.possible);
        break;
      default:
        break;
    }
  }, [marks]);

  const trash = (
    <svg viewBox="0 0 24 24" className="w-5 icon-trash">
      <path
        fill="white"
        d="M5 5h14l-.89 15.12a2 2 0 0 1-2 1.88H7.9a2 2 0 0 1-2-1.88L5 5zm5 5a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1zm4 0a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1z"
      ></path>
      <path
        fill="white"
        d="M8.59 4l1.7-1.7A1 1 0 0 1 11 2h2a1 1 0 0 1 .7.3L15.42 4H19a1 1 0 0 1 0 2H5a1 1 0 1 1 0-2h3.59z"
      ></path>
    </svg>
  );

  const notes = (
    <svg viewBox="0 0 24 24" className="w-5 icon-document-notes">
      <path
        fill="white"
        d="M6 2h6v6c0 1.1.9 2 2 2h6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2zm2 11a1 1 0 0 0 0 2h8a1 1 0 0 0 0-2H8zm0 4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2H8z"
      ></path>
      <polygon fill="white" points="14 2 20 8 14 8"></polygon>
    </svg>
  );

  const question = (
    <svg viewBox="0 0 24 24" className="w-5">
      <path fill="white" d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z"></path>
      <path
        fill="rgb(59, 130, 246)"
        d="M12 19.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm1-5.5a1 1 0 0 1-2 0v-1.41a1 1 0 0 1 .55-.9L14 10.5C14.64 10.08 15 9.53 15 9c0-1.03-1.3-2-3-2-1.35 0-2.49.62-2.87 1.43a1 1 0 0 1-1.8-.86C8.05 6.01 9.92 5 12 5c2.7 0 5 1.72 5 4 0 1.3-.76 2.46-2.05 3.24L13 13.2V14z"
      ></path>
    </svg>
  );

  const info = (
    <svg viewBox="0 0 24 24" className="w-5">
      <path fill="white" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z"></path>
      <path
        fill="rgb(59, 130, 246)"
        d="M11 12a1 1 0 0 1 0-2h2a1 1 0 0 1 .96 1.27L12.33 17H13a1 1 0 0 1 0 2h-2a1 1 0 0 1-.96-1.27L11.67 12H11zm2-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"
      ></path>
    </svg>
  );

  const edit = (
    <svg viewBox="0 0 24 24" className="w-5">
      <path d="M4 14a1 1 0 0 1 .3-.7l11-11a1 1 0 0 1 1.4 0l3 3a1 1 0 0 1 0 1.4l-11 11a1 1 0 0 1-.7.3H5a1 1 0 0 1-1-1v-3z"></path>
      <rect width="20" height="2" x="2" y="20" rx="1"></rect>
    </svg>
  );

  function handleChange(e, key, helper, isNum = false) {
    let value = e.target.value;
    if (isNum) {
      if (value === "") {
        helper(null);
        updateMarks(assignment.id, key, null);
        return;
      }

      value = parseFloat(value);
      if (isNaN(value)) {
        return;
      }
    }

    helper(value);
    updateMarks(assignment.id, key, value);
  }

  return (
    <>
      {notesVisible && (
        <Modal
          visible={notesVisible}
          setVisible={setNotesVisible}
          title={assignment.name + " Notes"}
          marks={marks}
          assignment={assignment}
          type="notes"
        />
      )}
      {mobileVisible && (
        <Modal
          visible={mobileVisible}
          setVisible={setMobileVisible}
          title={assignment.name + " Details"}
          handleMobileClick={() => updateMarks(assignment.id, "deleted", true)}
          marks={marks}
          assignment={assignment}
          type="mobile"
        />
      )}

      <div
        onClick={() => setMobileVisible(true)}
        className="flex rounded-lg shadow-lg border-separate overflow-clip sm:shadow-none active:shadow-none"
      >
        {editing && (
          <div
            style={{
              backgroundColor:
                categoryColors[isDark ? "dark" : "light"][
                  categories.indexOf(category) % categoryColors["light"].length
                ][0],
            }}
            className="flex-grow w-1"
          />
        )}

        <div className="flex flex-wrap gap-4 p-6 text-sm bg-white dark:bg-gray-800 w-full items-center h-fit hover:bg-black sm:hover:bg-white dark:hover:bg-gray-700 dark:sm:hover:bg-gray-800 hover:bg-opacity-5">
          {editing ? (
            <input
              value={name}
              className="border flex-grow rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-800 text-gray-900 dark:text-white px-2.5 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onChange={(e) => {
                handleChange(e, "name", setName);
              }}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="text-base font-light">{name}</span>
            </div>
          )}

          {editing ? (
            <CustomDropdown
              categories={categories}
              handleChange={(e) => {
                handleChange(e, "category", setCategory);
              }}
              category={category}
            />
          ) : (
            <span
              style={{
                backgroundColor:
                  categoryColors[isDark ? "dark" : "light"][
                    categories.indexOf(category) %
                      categoryColors["light"].length
                  ][0],
                color:
                  categoryColors[isDark ? "dark" : "light"][
                    categories.indexOf(category) %
                      categoryColors["light"].length
                  ][1],
              }}
              className="rounded px-2 py-0.5 text-xs font-semibold whitespace-nowrap"
            >
              {category}
            </span>
          )}

          <div className="hidden sm:flex-grow sm:flex" />

          <div className="flex gap-8">
            {editing ? (
              <div className="flex gap-1 items-center">
                <GradeInput
                  value={points}
                  onChange={(e) => handleChange(e, "points", setPoints, true)}
                />
                <span className="text-lg">/</span>
                <GradeInput
                  value={possible}
                  onChange={(e) =>
                    handleChange(e, "possible", setPossible, true)
                  }
                />
              </div>
            ) : (
              <div className="flex items-center gap-0.5">
                <span className="text-lg font-bold">
                  {points === null ? "X" : points}
                </span>
                <span className="-translate-y-px">/</span>
                <span className="text-lg font-bold">
                  {possible === null ? "X" : possible}
                </span>

                {points !== null && possible !== null && possible > 0 && (
                  <div className="flex pl-2 items-center gap-0.5">
                    <span>(</span>
                    <div className="flex items-baseline">
                      <span className="text-base font-semibold">
                        {Math.round((points / possible) * 100)}
                      </span>
                      <span className="text-sm">%</span>
                    </div>
                    <span>)</span>
                  </div>
                )}
              </div>
            )}

            <div className="col-span-1 md:flex hidden gap-2 items-center h-fit">
              <MiscButton
                destructive={false}
                handleClick={(e) => {
                  setNotesVisible(true);
                  e.stopPropagation();
                }}
                svg={notes}
              />

              <MiscButton
                destructive={true}
                handleClick={(e) => {
                  updateMarks(assignment.id, "deleted", true);
                }}
                svg={trash}
              />
            </div>

            <div className="hidden md:hidden sm:flex gap-2 justify-end">
              <MiscButton
                destructive={false}
                handleClick={() => setMobileVisible(true)}
                svg={info}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MiscButton({ destructive, handleClick, svg }) {
  return (
    <button
      className={`${
        destructive
          ? "bg-red-500 dark:bg-red-600"
          : "bg-blue-500 dark:bg-indigo-600"
      } p-1 translate-x-[-0.5px] rounded cursor-pointer`}
      onClick={handleClick}
    >
      {svg}
    </button>
  );
}

function CustomDropdown({ categories, handleChange, category, width = 20 }) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`relative w-24 lg:w-44 md:w-36 sm:w-28`}
    >
      <select
        value={category}
        onChange={handleChange}
        className={`block w-24 lg:w-44 md:w-36 sm:w-28 appearance-none border bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg py-2 px-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mr-8`}
      >
        {categories.map((possibleCategory, index) => {
          return (
            <option key={index} value={possibleCategory}>
              {possibleCategory}
            </option>
          );
        })}
      </select>

      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <div className="h-fit bg-white dark:bg-gray-800">
          <svg
            className="w-4 h-4 text-gray-400 ml-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function GradeInput({ value, onChange, placeholder = "Not graded" }) {
  return (
    <input
      className="border rounded p-1 text-base w-14 sm:w-16 dark:bg-gray-800 dark:border-gray-600"
      type="number"
      value={value == null ? "" : value}
      onChange={onChange}
      onClick={(e) => {
        e.stopPropagation();
      }}
    />
  );
}

function Modal({
  visible,
  setVisible,
  title,
  handleMobileClick = null,
  marks,
  assignment,
  type,
}) {
  const [wanted, setWanted] = useState(marks.isScale100 ? 90 : 3.5);

  useEffect(() => {
    setWanted(marks.isScale100 ? 90 : 3.5);
  }, [marks]);

  return (
    <div
      className={`flex justify-center items-center fixed top-0 left-0 w-screen h-screen z-50 bg-opacity-20 transition-opacity duration-300 bg-black dark:bg-gray-600 dark:bg-opacity-50 ${
        !visible && "invisible opacity-0"
      }`}
      onClick={() => setVisible(false)}
    >
      <div className="p-8">
        <div className="flex flex-col gap-2 rounded bg-white dark:bg-gray-800 bg-opacity-100 z-90 p-6">
          <h3 className="font-semibold text-xl">{title}</h3>

          <p className="max-w-[60ch] min-w-[10ch]">
            {assignment.notes || "No notes"}
          </p>
          <hr />

          <div className="flex items-baseline flex-wrap">
            <p className="pb-2">To have a</p>
            <div className="mx-2">
              <GradeInput
                value={wanted}
                onChange={(e) =>
                  setWanted(
                    isNaN(e.target.value) ? null : parseFloat(e.target.value)
                  )
                }
              />
            </div>
            <p>
              in this class, you need at least a&nbsp;
              <b>
                {!isNaN(wanted)
                  ? scoreNeeded(marks, wanted / 100, assignment)
                  : "0"}
                /{assignment.possible}
              </b>
              &nbsp;(
              {!isNaN(wanted)
                ? (
                    (scoreNeeded(marks, wanted / 100, assignment) /
                      assignment.possible) *
                    100
                  ).toFixed(1)
                : "0"}
              %) on this assignment
            </p>
          </div>

          {type == "mobile" && (
            <button
              onClick={handleMobileClick}
              className="bg-red-500 rounded-full uppercase font-semibold text-xs text-white px-4 py-2 w-fit mt-4"
            >
              Delete
            </button>
          )}
        </div>
      </div>
      <h2 className="fixed top-[90%] text-xl text-white font-semibold font-sans">
        Tap anywhere to dismiss
      </h2>
    </div>
  );
}
