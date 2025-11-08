export default function ClinicStatusCard() {
  const clinicOpen = true; // change to false to simulate closed clinic
  const openHours = '8:00 AM - 5:00 PM';

  return (
    <div className="p-4 rounded-xl shadow bg-white">
      <h3 className="font-semibold mb-2">Clinic Status</h3>
      <p
        className={`text-lg font-semibold ${
          clinicOpen ? 'text-green-600' : 'text-red-600'
        }`}
      >
        {clinicOpen ? 'Open' : 'Closed'}
      </p>
      <p className="text-sm text-gray-500">Hours: {openHours}</p>
    </div>
  );
}
