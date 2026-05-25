import { useState } from "react";
import "lib-components-react/style.css";
import {
  Button,
  Card,
  FormField,
  InfoCard,
  Input,
  PromoCard,
  RadioButton,
  SearchBar,
  Select,
  Sumador,
  Table,
  Table2,
  Text,
  Textarea,
} from "lib-components-react";

const productos = [
  { id: 1, nombre: "Laptop", precio: 1200 },
  { id: 2, nombre: "Teclado", precio: 80 },
  { id: 3, nombre: "Mouse", precio: 30 },
];

const sections = [
  { id: "button", label: "Button" },
  { id: "input", label: "Input" },
  { id: "textarea", label: "Textarea" },
  { id: "select", label: "Select" },
  { id: "radioButton", label: "RadioButton" },
  { id: "cards", label: "Cards" },
  { id: "typography", label: "Typography" },
  { id: "table", label: "Table" },
  { id: "table2", label: "Table2" },
  { id: "sumador", label: "Sumador" },
  { id: "searchBar", label: "SearchBar" },
];

/** Demo interactiva de los componentes de lib-components-react. */
function LibraryDemo() {
  const [active, setActive] = useState("button");
  const [cantidad, setCantidad] = useState(1);
  const [color, setColor] = useState("rojo");
  const [query, setQuery] = useState("");
  const [resultado, setResultado] = useState("");
  const [validationError, setValidationError] = useState(null);

  return (
    <div
      className="flex min-h-[600px] gap-6 bg-white text-left text-gray-900"
      style={{
        colorScheme: "light",
        "--bg": "#ffffff",
        "--text": "#191c1e",
        "--muted": "#565e74",
        "--border": "#e6e8eb",
        "--accent": "#0056c3",
        "--container": "#256fe7",
        "--surface": "#eceef0",
        "--danger": "#ba1a1a",
        "--on-surface": "#191c1e",
      }}
    >
      <aside className="w-56 shrink-0 border-r border-gray-200 p-4">
        <h2 className="mb-3 text-lg font-semibold">Components</h2>
        <nav className="flex flex-col gap-1">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActive(section.id)}
              className={`rounded-md px-3 py-2 text-left text-sm transition-colors ${
                active === section.id
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="flex-1 p-6">
        <h2 className="mb-6 text-2xl font-bold">
          {sections.find((s) => s.id === active)?.label} Component
        </h2>

        {active === "cards" && (
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
          >
            <Card
              title="Horizon Alpha X"
              description="Workstation de alto rendimiento para renderizado 3D y simulaciones."
              badge="NUEVO"
              tags={["64GB RAM", "RTX 4090"]}
              footer={<Button variant="primary">Detalles</Button>}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <PromoCard
                title="Promoción"
                description="Descuento del 15% en componentes seleccionados este mes."
                backgroundColor="#0056C3"
              />
              <InfoCard
                title="Soporte Técnico 24/7"
                description="Asistencia experta para tu configuración."
              />
            </div>
          </div>
        )}

        {active === "input" && (
          <div className="flex flex-wrap gap-4">
            <div className="panel">
              <FormField label="Name" name="user-name">
                <Input name="user-name" placeholder="Enter your name" />
              </FormField>
            </div>
            <div className="panel">
              <FormField label="Phone number" name="user-phone">
                <Input
                  name="user-phone"
                  type="tel"
                  placeholder="+502 0000-0000"
                />
              </FormField>
            </div>
            <div className="panel">
              <FormField label="Age" name="user-age">
                <Input name="user-age" type="number" placeholder="0" />
              </FormField>
            </div>
            <div className="panel">
              <FormField label="Disabled example" name="disabled-input">
                <Input
                  name="disabled-input"
                  disabled
                  placeholder="You cannot type here"
                />
              </FormField>
            </div>
            <div className="panel">
              <FormField label="Email" name="user-email">
                <Input
                  name="user-email"
                  type="email"
                  placeholder="example@mail.com"
                />
              </FormField>
            </div>
            <div className="panel">
              <FormField
                label="Validation Example"
                name="error-input"
                error={validationError}
              >
                <Input
                  name="error-input"
                  error={validationError}
                  placeholder="Press the button"
                />
              </FormField>
              <Button
                onClick={() =>
                  setValidationError(
                    validationError ? null : "Este campo es requerido",
                  )
                }
              >
                Toggle Error
              </Button>
            </div>
            <div className="panel">
              <FormField label="Password" name="user-password">
                <Input
                  name="user-password"
                  type="password"
                  placeholder="Enter your password"
                />
              </FormField>
              <Button>Login</Button>
            </div>
          </div>
        )}

        {active === "textarea" && (
          <div className="flex flex-wrap gap-4">
            <div className="panel">
              <Textarea label="Textarea" placeholder="Escribe un comentario" />
            </div>
            <div className="panel">
              <Textarea
                label="Textarea (disabled)"
                placeholder="No puedes escribir aquí"
                disabled
              />
            </div>
          </div>
        )}

        {active === "select" && (
          <div className="flex flex-col gap-3">
            <Select label="Select" defaultValue="">
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option value="uno">Opción uno</option>
              <option value="dos">Opción dos</option>
            </Select>
          </div>
        )}

        {active === "button" && (
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="mb-2 text-base font-semibold">Variantes</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="tertiary">Tertiary</Button>
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold">Tamaños</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" size="sm">
                  Small
                </Button>
                <Button variant="primary" size="md">
                  Medium
                </Button>
                <Button variant="primary" size="lg">
                  Large
                </Button>
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold">Con icono</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" iconName="Bolt">
                  Con rayo
                </Button>
                <Button variant="secondary" iconName="NewItem">
                  Nuevo item
                </Button>
                <Button variant="tertiary" iconName="Arrow">
                  Siguiente
                </Button>
                <Button variant="secondary" iconName="Cart">
                  Carrito
                </Button>
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold">Evento</h3>
              <Button
                variant="primary"
                iconName="Email"
                onClick={() => alert("Correo enviado")}
              >
                Enviar correo
              </Button>
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold">Deshabilitado</h3>
              <Button disabled>Deshabilitado</Button>
            </div>
          </div>
        )}

        {active === "radioButton" && (
          <div className="flex flex-col gap-3">
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <RadioButton
                  name="color"
                  value="rojo"
                  checked={color === "rojo"}
                  onChange={(event) => setColor(event.target.value)}
                />
                Rojo
              </label>
              <label className="flex items-center gap-2">
                <RadioButton
                  name="color"
                  value="azul"
                  checked={color === "azul"}
                  onChange={(event) => setColor(event.target.value)}
                />
                Azul
              </label>
              <label className="flex items-center gap-2">
                <RadioButton
                  name="color"
                  value="verde"
                  checked={color === "verde"}
                  onChange={(event) => setColor(event.target.value)}
                />
                Verde
              </label>
            </div>
            <p className="text-sm text-gray-600">Seleccionado: {color}</p>
          </div>
        )}

        {active === "sumador" && (
          <div className="flex flex-col gap-3">
            <Sumador value={cantidad} onChange={setCantidad} min={1} max={10} />
            <p className="text-sm text-gray-600">Cantidad: {cantidad}</p>
          </div>
        )}

        {active === "typography" && (
          <div className="flex flex-col gap-2">
            <Text variant="DisplayLarge">DisplayLarge</Text>
            <Text variant="HeadlineLarge">HeadlineLarge</Text>
            <Text variant="HeadlineMedium">HeadlineMedium</Text>
            <Text variant="BodyLarge">BodyLarge: texto base de párrafo.</Text>
            <Text variant="LabelLarge">LABELLARGE</Text>
            <Text variant="code">npm install lib-components-react</Text>
          </div>
        )}

        {active === "table" && (
          <Table
            data={productos}
            keyField="id"
            columns={[
              { key: "nombre", header: "Nombre" },
              { key: "precio", header: "Precio (USD)" },
            ]}
          />
        )}

        {active === "table2" && (
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="mb-2 text-base font-semibold">Variante simple</h3>
              <Table2
                variant="simple"
                title="Table2 simple"
                rows={[
                  { label: "Framework", value: "React" },
                  { label: "Librería", value: "lib-components-react" },
                ]}
              />
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold">Variante progress</h3>
              <Table2
                variant="progress"
                title="Avance general"
                columns={[
                  { header: "Actividad", accessor: "actividad" },
                  { header: "Avance", accessor: "avance", type: "progress" },
                ]}
                rows={[
                  { id: "frontend", actividad: "Frontend", avance: 75 },
                  { id: "backend", actividad: "Backend", avance: 50 },
                  { id: "docs", actividad: "Documentación", avance: 90 },
                ]}
              />
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold">
                Variante specifications
              </h3>
              <Table2
                variant="specifications"
                title="Detalle técnico"
                sections={[
                  {
                    title: "Rendimiento",
                    rows: [
                      { label: "Procesador", value: "Intel Core i9" },
                      { label: "Memoria RAM", value: "64 GB DDR5" },
                    ],
                  },
                  {
                    title: "Pantalla",
                    rows: [
                      { label: "Panel", value: '16" 4K OLED' },
                      { label: "Refresh", value: "120Hz" },
                    ],
                  },
                ]}
              />
            </div>
          </div>
        )}

        {active === "searchBar" && (
          <div className="flex flex-col gap-3">
            <SearchBar
              query={query}
              placeholder="Buscar producto"
              buttonText="Buscar"
              onQueryChange={setQuery}
              onSearch={() => setResultado(`Buscando: ${query}`)}
            />
            {resultado && <p className="text-sm text-gray-600">{resultado}</p>}
          </div>
        )}
      </section>
    </div>
  );
}

export default LibraryDemo;
