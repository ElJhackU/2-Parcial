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
      label: "helper/note/active",
      header: "bg-red-500",
      border: "border-blue-500",
    },
    future: {
      label: "helper/note/future",
      header: "bg-purple-500",
      border: "border-green-500",
    },
    completed: {
      label: "helper/note/completed",
      header: "bg-gray-400",
      border: "border-transparent",
    },
  };

  const current = styles[status];

  return (
    <div className="w-[360px] mb-4">
      <p className="text-xs text-purple-500 font-semibold mb-1">
        ❖ {current.label}
      </p>

      <div className={`bg-white rounded-xl shadow-md border-2 ${current.border}`}>
        
        {/* HEADER */}
        <div className={`${current.header} text-white flex justify-between items-center px-5 py-4`}>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border flex items-center justify-center">
              {number}
            </div>
            <h2 className="font-bold">{title}</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-bold">{code}</span>
            <span>♦</span>
          </div>

        </div>

        {/* BODY */}
        <div className="px-5 py-4">
          <p className="text-gray-700 mb-3">{description}</p>

          <hr className="mb-3" />

          <div className="flex justify-between text-sm text-gray-400">
            <span>Last Updated</span>
            <span>{date}</span>
          </div>
        </div>

      </div>
    </div>
  );
}