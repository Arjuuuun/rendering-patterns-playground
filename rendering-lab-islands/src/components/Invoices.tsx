import { batch, computed, signal } from "@preact/signals";
import { useMemo, useRef, useState } from "preact/hooks";

const ROWS = 400;

type Row = { quantity: number; price: number };

function makeRows(): Row[] {
  return Array.from({ length: ROWS }, () => ({ quantity: 1, price: 18 }));
}

function readNumber(input: HTMLInputElement) {
  return Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : 0;
}

// LESSON: Two animation frames allow a browser paint opportunity before recording the time.
function measurePaint(start: number, output: HTMLSpanElement | null) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (output) output.textContent = `${(performance.now() - start).toFixed(1)} ms`;
  }));
}

// LESSON: Updating hook state runs this component again and calculates all line totals again.
export function HooksInvoice() {
  const [rows, setRows] = useState(makeRows);
  const runs = useRef(0);
  const timing = useRef<HTMLSpanElement>(null);
  runs.current += 1;
  const grandTotal = rows.reduce((total, row) => total + row.quantity * row.price, 0);

  function updateRow(index: number, field: keyof Row, value: number) {
    const start = performance.now();
    setRows(rows.map((row, rowIndex) => rowIndex === index ? { ...row, [field]: value } : row));
    measurePaint(start, timing.current);
  }

  return <section>
    <h2>A: useState</h2>
    <p>Component runs: {runs.current}</p>
    <p>Keystroke to paint: <span ref={timing}>—</span></p>
    <div class="invoice-rows"><table><thead><tr><th>Row</th><th>Quantity</th><th>Unit price</th><th>Line total</th></tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>
        <td>{index + 1}</td>
        <td><input aria-label={`A row ${index + 1} quantity`} type="number" value={row.quantity} onInput={(event) => updateRow(index, "quantity", readNumber(event.currentTarget))} /></td>
        <td><input aria-label={`A row ${index + 1} unit price`} type="number" value={row.price} onInput={(event) => updateRow(index, "price", readNumber(event.currentTarget))} /></td>
        <td>${(row.quantity * row.price).toFixed(2)}</td>
      </tr>)}</tbody></table></div>
    <p>Grand total: ${grandTotal.toFixed(2)}</p>
  </section>;
}

// LESSON: Each row owns signals, and its line total depends on just those signals.
function makeSignalRow() {
  const quantity = signal(1);
  const price = signal(18);
  const total = computed(() => quantity.value * price.value);
  const displayTotal = computed(() => total.value.toFixed(2));
  return { quantity, price, total, displayTotal };
}

type SignalRow = ReturnType<typeof makeSignalRow>;

function SignalInvoiceRow({ row, index, timing }: { row: SignalRow; index: number; timing: { current: HTMLSpanElement | null } }) {
  function update(field: "quantity" | "price", input: HTMLInputElement) {
    const start = performance.now();
    row[field].value = readNumber(input);
    measurePaint(start, timing.current);
  }

  return <tr>
    <td>{index + 1}</td>
    <td><input aria-label={`B row ${index + 1} quantity`} type="number" value={row.quantity.value} onInput={(event) => update("quantity", event.currentTarget)} /></td>
    <td><input aria-label={`B row ${index + 1} unit price`} type="number" value={row.price.value} onInput={(event) => update("price", event.currentTarget)} /></td>
    <td>${row.displayTotal}</td>
  </tr>;
}

// LESSON: The grand total is computed from the 400 computed line totals.
export function SignalsInvoice() {
  const runs = useRef(0);
  const timing = useRef<HTMLSpanElement>(null);
  runs.current += 1;
  const invoice = useMemo(() => {
    const rows = Array.from({ length: ROWS }, makeSignalRow);
    const grandTotal = computed(() => rows.reduce((sum, row) => sum + row.total.value, 0));
    const displayGrandTotal = computed(() => grandTotal.value.toFixed(2));
    return { rows, displayGrandTotal };
  }, []);

  // LESSON: batch groups the 400 changes into one update to their dependents.
  function addFive() {
    batch(() => {
      for (const row of invoice.rows) row.quantity.value += 5;
    });
  }

  return <section>
    <h2>B: signals</h2>
    <p>Component runs: {runs.current}</p>
    <p>Keystroke to paint: <span ref={timing}>—</span></p>
    <button onClick={addFive}>+5 to all rows</button>
    <div class="invoice-rows"><table><thead><tr><th>Row</th><th>Quantity</th><th>Unit price</th><th>Line total</th></tr></thead>
      <tbody>{invoice.rows.map((row, index) => <SignalInvoiceRow key={index} row={row} index={index} timing={timing} />)}</tbody></table></div>
    <p>Grand total: ${invoice.displayGrandTotal}</p>
  </section>;
}

// LESSON: A diamond has one source, two derived values, and one shared dependent.
export function Diamond() {
  const demo = useMemo(() => {
    const price = signal(100);
    const gst = computed(() => price.value * 0.18);
    const discount = computed(() => price.value * 0.10);
    let payableRuns = 0;
    const payable = computed(() => {
      payableRuns += 1;
      return price.value + gst.value - discount.value;
    });
    const displayPayable = computed(() => payable.value.toFixed(2));
    const runs = signal(0);
    // LESSON: Computed values are lazy, so read payable before showing its count.
    void payable.value;
    runs.value = payableRuns;
    return { price, gst, discount, payable, displayPayable, runs, getRuns: () => payableRuns };
  }, []);

  function updatePrice(input: HTMLInputElement) {
    demo.price.value = readNumber(input);
    // LESSON: Reading the computed value ensures the displayed count is up to date.
    void demo.payable.value;
    demo.runs.value = demo.getRuns();
  }

  const gstText = useMemo(() => computed(() => demo.gst.value.toFixed(2)), [demo]);
  const discountText = useMemo(() => computed(() => demo.discount.value.toFixed(2)), [demo]);
  return <section>
    <h2>Diamond: price → GST and discount → payable</h2>
    <label>Price <input type="number" value={demo.price.value} onInput={(event) => updatePrice(event.currentTarget)} /></label>
    <p>GST (18%): ${gstText}</p>
    <p>Discount (10%): ${discountText}</p>
    <p>Payable: ${demo.displayPayable}</p>
    <p>Payable recalculations: {demo.runs}</p>
  </section>;
}
