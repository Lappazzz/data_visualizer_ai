import DatasetTable from '../../[components]/DatasetTable';

const fields = ["vaesto_kieli_fi_p","vaesto_kieli_sv_p","vaesto_kieli_ulk_p","vaesto_tausta_ulk_p"];
const fieldLabels = {
  vaesto_kieli_fi_p: "Suomenkielisten osuus, %",
  vaesto_kieli_sv_p: "Ruotsinkielisten osuus, %",
  vaesto_kieli_ulk_p: "Vieraskielisten osuus, %",
  vaesto_tausta_ulk_p: "Ulkomaalaistaustaisten osuus, %"
};

export default function Page() {
  return <DatasetTable title="Kielenrakenne" fields={fields} fieldLabels={fieldLabels} />;
}
