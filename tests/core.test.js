import test from"node:test";import assert from"node:assert/strict";import{validTransaction,totals,byCategory,toCSV,parseCSV}from"../src/core.js";
const rows=[{date:"2026-12-01",description:'Client, "phase 1"',type:"income",category:"Freelance",scope:"business",amount:10000},{date:"2026-12-02",description:"Supplies",type:"expense",category:"Supplies",scope:"business",amount:1500},{date:"2026-12-03",description:"Groceries",type:"expense",category:"Food",scope:"personal",amount:800},{date:"2026-11-30",description:"Old",type:"income",category:"Salary",scope:"personal",amount:5000}];
test("validates positive transactions",()=>{assert.equal(validTransaction(rows[0]),true);assert.equal(validTransaction({...rows[0],amount:0}),false);assert.equal(validTransaction({...rows[0],type:"transfer"}),false);});
test("rejects impossible calendar dates",()=>{assert.equal(validTransaction({...rows[0],date:"2026-02-30"}),false);assert.equal(validTransaction({...rows[0],date:"2026-13-01"}),false);});
test("computes monthly cash flow",()=>assert.deepEqual(totals(rows,"2026-12"),{income:10000,expense:2300,net:7700}));
test("groups monthly expenses",()=>assert.deepEqual(byCategory(rows,"2026-12"),[{category:"Supplies",amount:1500},{category:"Food",amount:800}]));
test("CSV round trips commas and quotes",()=>{const parsed=parseCSV(toCSV(rows));assert.equal(parsed.length,4);assert.equal(parsed[0].description,rows[0].description);assert.equal(parsed[0].amount,10000);});
test("rejects CSV missing required columns",()=>assert.throws(()=>parseCSV("date,description\n2026-01-01,x"),/requires date/));
test("rejects malformed quoted CSV",()=>assert.throws(()=>parseCSV('date,description,type,category,amount\n2026-01-01,"unfinished,expense,Food,5'),/unclosed quoted field/));
