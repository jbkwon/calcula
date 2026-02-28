function calculate() {
  const salary = Number(document.getElementById("salary").value);

  if (!salary || salary <= 0) {
    alert("월급을 입력하세요.");
    return;
  }

  const pension = salary * 0.045;
  const health = salary * 0.03545;
  const longTerm = health * 0.1281;
  const employment = salary * 0.009;

  let incomeTaxRate = 0.02;
  if (salary > 2000000 && salary <= 4000000) incomeTaxRate = 0.05;
  else if (salary > 4000000 && salary <= 7000000) incomeTaxRate = 0.08;
  else if (salary > 7000000) incomeTaxRate = 0.12;

  const incomeTax = salary * incomeTaxRate;

  const totalDeduction =
    pension + health + longTerm + employment + incomeTax;

  const netSalary = salary - totalDeduction;

  document.getElementById("result").innerHTML = `
    <h2>계산 결과</h2>
    <p>국민연금: ${Math.round(pension).toLocaleString()}원</p>
    <p>건강보험: ${Math.round(health).toLocaleString()}원</p>
    <p>장기요양보험: ${Math.round(longTerm).toLocaleString()}원</p>
    <p>고용보험: ${Math.round(employment).toLocaleString()}원</p>
    <p>소득세(간이): ${Math.round(incomeTax).toLocaleString()}원</p>
    <hr>
    <p><strong>예상 실수령액: ${Math.round(netSalary).toLocaleString()}원</strong></p>
    <p>연 실수령액: ${(Math.round(netSalary) * 12).toLocaleString()}원</p>
  `;
}