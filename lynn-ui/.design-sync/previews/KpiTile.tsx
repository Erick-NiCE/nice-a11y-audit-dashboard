import { KpiTile } from 'lynn-ui';

const w = (n: number) => ({ width: n });

export function Canonical() {
  return (
    <div style={w(300)}>
      <KpiTile
        label="Average handle time"
        value="6m 12s"
        delta="-8.2%"
        sentiment="good"
        scope="All voice queues"
        period="Last 7 days"
        status="success"
        series={[412, 405, 418, 399, 392, 387, 395, 381, 376, 372]}
        tone="emerald"
      />
    </div>
  );
}

export function Statuses() {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <div style={w(260)}>
        <KpiTile label="CSAT" value="94.1%" delta="+1.4 pts" sentiment="good" scope="All channels" period="Last 7 days" status="success" />
      </div>
      <div style={w(260)}>
        <KpiTile label="Service level" value="78%" delta="-3.1 pts" sentiment="bad" scope="Billing queue" period="Today" status="warning" />
      </div>
      <div style={w(260)}>
        <KpiTile label="Abandon rate" value="9.6%" delta="+2.2 pts" sentiment="bad" scope="Voice" period="Today" status="critical" />
      </div>
      <div style={w(260)}>
        <KpiTile label="Chat concurrency" value="2.4" delta="0.0" direction="flat" sentiment="neutral" scope="Digital" period="Today" status="neutral" />
      </div>
    </div>
  );
}

export function Loading() {
  return (
    <div style={w(300)}>
      <KpiTile label="Contacts handled" value="" loading scope="All channels" period="Last 7 days" />
    </div>
  );
}

export function Row() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 240px)', gap: 16 }}>
      <KpiTile label="Contacts handled" value="18,432" delta="+4.6%" sentiment="good" scope="All channels" period="Last 7 days" series={[1210, 1340, 1280, 1415, 1502, 1466, 1588]} tone="blue" />
      <KpiTile label="First contact resolution" value="82.4%" delta="+0.9 pts" sentiment="good" scope="All queues" period="Last 7 days" series={[79, 80, 80, 81, 82, 81, 82]} tone="emerald" />
      <KpiTile label="Average wait" value="42s" delta="+11%" sentiment="bad" scope="Voice" period="Last 7 days" series={[31, 33, 36, 35, 38, 40, 42]} tone="coral" />
    </div>
  );
}
