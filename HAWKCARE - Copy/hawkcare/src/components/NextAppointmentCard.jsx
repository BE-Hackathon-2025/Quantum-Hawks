export default function NextAppointmentCard({ appointment, loading }) {
  return (
    <div className="p-4 rounded-xl shadow bg-white">
      <h3 className="font-semibold mb-2">Next Appointment</h3>

      {loading ? (
        <div className="space-y-2">
          <div className="animate-pulse h-5 w-40 bg-gray-200 rounded" />
          <div className="animate-pulse h-4 w-56 bg-gray-200 rounded" />
          <div className="animate-pulse h-4 w-48 bg-gray-200 rounded" />
        </div>
      ) : !appointment ? (
        <p className="text-gray-600">No upcoming appointment.</p>
      ) : (
        <div className="space-y-1">
          <p className="text-gray-900">
            {appointment.date} • {appointment.time}
          </p>
          <p className="text-sm text-gray-700">{appointment.provider}</p>
          <p className="text-sm text-gray-500">{appointment.location}</p>
          {appointment.reason && (
            <p className="text-sm text-gray-500">Reason: {appointment.reason}</p>
          )}
        </div>
      )}
    </div>
  );
}