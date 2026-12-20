const rows = [
  ["How you ask", "Preset classes and drawn zones", "A sentence describing the moment"],
  ["New incident type", "Wait for configuration or retraining", "Search or alert in plain language"],
  ["Review after an event", "Manual timeline scrubbing", "Timestamped clips with confidence scores"],
  ["Who can operate it", "Often specialist or integrator led", "Supervisors and operators on site"],
  ["Camera estate", "May require new analytics appliances", "Works with existing NVR, RTSP, ONVIF, VMS"],
  ["Deployment", "Frequently tied to one architecture", "Edge, on-premise, cloud, or hybrid"],
];

export function Comparison() {
  return (
    <div className="min-w-[720px] overflow-hidden rounded-[28px] border border-black/10 bg-white">
      <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-black/10 bg-paper-2 text-sm font-semibold">
        <div className="px-4 py-4">Question</div>
        <div className="px-4 py-4">Legacy VMS / presets</div>
        <div className="px-4 py-4 text-periwinkle">Sensemaker VLM</div>
      </div>
      {rows.map((row) => (
        <div key={row[0]} className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-black/8 text-sm last:border-b-0">
          <div className="px-4 py-4 font-medium">{row[0]}</div>
          <div className="px-4 py-4 text-muted">{row[1]}</div>
          <div className="px-4 py-4">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}
