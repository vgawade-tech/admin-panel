import profile from "../../schemas/Profile.json"
import SchemaForm from "../../components/SchemaFome";
export default function ProfilePage() {
  return (
    <div>
        <SchemaForm 
        schema={profile}
        onSubmit={(data) => console.log("VAC Config:", data)}
        />
    </div>
  )
}