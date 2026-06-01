const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	let sum=0;
	const prices= document.querySelectorAll(".price");
	for(let i=0;i<prices.length;i++){
		sum=sum+Number(prices[i].textContent);
	}
	const p = document.createElement("p");
    p.textContent = `Total Price: ${sum}`;

    document.body.appendChild(p);
  
};

getSumBtn.addEventListener("click", getSum);

