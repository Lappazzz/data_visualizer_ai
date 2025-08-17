import DatasetTable from '../../[components]/DatasetTable';

const fields = ["vaesto_alle15_p","vaesto_15_64_p","vaesto_yli64_p","vaesto_keski_ika"];
const fieldLabels = {
  vaesto_alle15_p: "Alle 15-vuotiaiden osuus, %",
  vaesto_15_64_p: "15–64-vuotiaiden osuus, %",
  vaesto_yli64_p: "65 vuotta täyttäneiden osuus, %",
  vaesto_keski_ika: "Keski-ikä"
};

export default function Page() {
  return <DatasetTable title="Ikärakenne" fields={fields} fieldLabels={fieldLabels} />;
}
