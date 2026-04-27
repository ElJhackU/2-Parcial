import StatusLabel from "./StatusLabel";

export default function NoteCard({
  status = "active",
  number = 1,
  title = "Agenda/Topic",
  code = "SAAS-0000",
  description = "Description of what is done here",
  date = "3/8/2020",
}) {
  const styles = {
    active: {
      header: "bg-red-500",
      border: "border-blue-500",
    },
    future: {
      header: "bg-purple-500",
      border: "border-green-500",
    },
    completed: {
      header: "bg-gray-400",
      border: "border-transparent",
    },
  };

  const current = styles[status];

  return (
    <div className="w-[365px]">
      <StatusLabel status={status} />

      <div
        className={`bg-white rounded-xl overflow-hidden shadow-md border-2 ${current.border}`}
      >
        <div
          className={`${current.header} text-white flex items-center justify-between px-5 py-5`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-lg">
              {number}
            </div>

            <h2 className="font-bold">{title}</h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-bold">{code}</span>
            <span className="text-2xl font-bold">♦</span>
          </div>
        </div>

        <div className="px-5 py-5">
          <p className="text-gray-800 text-base mb-4">{description}</p>

          <hr className="border-gray-300 mb-3" />

          <div className="flex justify-between text-sm text-gray-400">
            <span>Last Updated</span>
            <span>{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
