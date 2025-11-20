
export default function InfoCard({icon,heading,par}) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-xl hover:shadow-2xl border border-gray-100 transform hover:translate-y-[-5px] transition duration-300 cursor-pointer text-center">
        <div>{icon}</div>
        <h3  className="text-xl font-semibold text-gray-900 mb-2">{heading}</h3>
        <p  className="text-gray-500 text-sm">{par}</p>
    </div>
  )
}
