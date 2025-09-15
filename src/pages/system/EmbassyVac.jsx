import SchemaForm from "../../components/SchemaFome";
import vacSchema from "../../schemas/VAC-config.json";
export default function EmbassyVac() {
  return( 
    
  <div className="p-6">
      <SchemaForm
        schema={vacSchema}
        onSubmit={(data) => console.log("VAC Config:", data)}
        /> 
    </div>  
      )
}