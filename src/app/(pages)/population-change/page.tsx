import DatasetTable from '../../[components]/DatasetTable';

const fields = ["vaesto","kokmuutos","kokmuutos_p","vaesto_tausta_ulk_p","vaesto_maa_pa"];
const fieldLabels = {
  vaesto: "Väestö 31.12",
  kokmuutos: "Väkiluvun muutos",
  kokmuutos_p: "Väkiluvun muutos, %",
  vaesto_tausta_ulk_p: "Ulkomaalaistaustaisten osuus, %",
  vaesto_maa_pa: "Väestöntiheys"
};

export default function Page() {
  return <DatasetTable title="Väestön muutoksen tiedot" fields={fields} fieldLabels={fieldLabels} />;
}
