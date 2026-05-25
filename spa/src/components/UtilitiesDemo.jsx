import { useState } from "react";
import { StringUtils } from "../common/utils";
import { localStorageService } from "../services";

/** Demo de StringUtils y localStorageService. */
function UtilitiesDemo() {
  const [text, setText] = useState("  hola    mundo desde react  ");
  const [savedData, setSavedData] = useState("Sin datos guardados");

  const normalizedText = StringUtils.normalizeSpaces(text);
  const demoData = {
    original: text,
    normalized: normalizedText,
    capitalized: StringUtils.capitalize(normalizedText),
    titleCase: StringUtils.toTitleCase(normalizedText),
    truncated: StringUtils.truncate(normalizedText, 10),
  };

  const saveData = () => {
    localStorageService.set("demo", demoData);
    setSavedData("Datos guardados en localStorage");
  };

  const readData = () => {
    const data = localStorageService.get("demo");
    setSavedData(
      data ? JSON.stringify(data, null, 2) : "No hay datos guardados",
    );
  };

  const clearData = () => {
    localStorageService.clearAppData();
    setSavedData("Datos de la app eliminados");
  };

  return (
    <>
      <section>
        <h2>StringUtils</h2>
        <label htmlFor="demo-text">Texto de prueba</label>
        <textarea
          id="demo-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
          style={{ width: "100%", marginTop: 8 }}
        />

        <ul>
          <li>
            <strong>Normalizado:</strong> {demoData.normalized}
          </li>
          <li>
            <strong>Capitalizado:</strong> {demoData.capitalized}
          </li>
          <li>
            <strong>Title Case:</strong> {demoData.titleCase}
          </li>
          <li>
            <strong>Truncado:</strong> {demoData.truncated}
          </li>
        </ul>
      </section>

      <section>
        <h2>localStorageService</h2>
        <button type="button" onClick={saveData}>
          Guardar
        </button>{" "}
        <button type="button" onClick={readData}>
          Leer
        </button>{" "}
        <button type="button" onClick={clearData}>
          Limpiar datos de la app
        </button>

        <pre style={{ whiteSpace: "pre-wrap" }}>{savedData}</pre>
      </section>
    </>
  );
}

export default UtilitiesDemo;
