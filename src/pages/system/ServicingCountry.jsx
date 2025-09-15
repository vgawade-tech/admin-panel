import CountrySchema from "../../schemas/ServicingCountry.json";
import SchemaForm from "../../components/SchemaFome";
export default function ServicingCountry() {

    return(
      <div className="p-6">
      <SchemaForm
        schema={CountrySchema}
        onSubmit={(data) => console.log("country config", data)}
        /> 
    </div> 
)}