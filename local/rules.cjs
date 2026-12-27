'use strict'
const text = value => typeof value === 'string' && !!value.trim()
const cents = value => typeof value === "number" && value >= 0 && value <= 1e9 &&
  Math.abs(Math.round(value*100)-value*100)<0.00001

function inspectRow(r, warn, accepted) {
  if (!text(r.sku)) warn("sku")
  if (!Number.isInteger(r.quantity)||r.quantity<1||r.quantity>100000) warn("quantidade")
  if (!cents(r.unitPrice)) warn("preco")
  if (!cents(r.discount??0)) warn("desconto")
  if (cents(r.unitPrice) && Number.isInteger(r.quantity) && cents(r.discount??0)) {
    if (Math.round((r.discount??0)*100)>Math.round(r.unitPrice*100)*r.quantity) warn("desconto_excessivo")
    if (r.unitPrice*r.quantity>1e9) warn("subtotal_alto")
  }
  return String(r.sku).trim().toUpperCase()
}

function aggregate(rows) {
  const gross=rows.reduce((n,r)=>n+Math.round(r.unitPrice*100)*r.quantity,0)
  const deduction=rows.reduce((n,r)=>n+Math.round((r.discount??0)*100),0)
  return {grossCents:gross,discountCents:deduction,netCents:gross-deduction}
}

const example = {
  "sku": "A-1",
  "quantity": 3,
  "unitPrice": 4.99,
  "discount": 1
}
module.exports = {inspectRow, aggregate, example}
