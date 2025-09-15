// src/pages/DocumentConfigPage.jsx
import SchemaForm from "../components/SchemaFome.jsx";
import documentSchema from "../schemas/Document-config.json";

export default function DocumentConfigPage() {
  return (
    <div className="p-6">
      <SchemaForm
        schema={documentSchema}
        onSubmit={(data) => console.log("Document Config:", data)}
      />
    </div>
  );
}
