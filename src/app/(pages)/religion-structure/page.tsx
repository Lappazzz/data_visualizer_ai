import DatasetTable from '../../[components]/DatasetTable';

const fields = ["vaesto_usk_evlut_p","vaesto_usk_muu_p","vaesto_usk_ei_p"];
const fieldLabels = {
  vaesto_usk_evlut_p: "Ev.lut kirkkoon kuuluvien osuus, %",
  vaesto_usk_muu_p: "Muihin uskontokuntiin kuuluvien osuus, %",
  vaesto_usk_ei_p: "Uskontokuntiin kuulumattomien osuus, %"
};

export default function Page() {
  return <DatasetTable title="Uskonto" fields={fields} fieldLabels={fieldLabels} />;
}
