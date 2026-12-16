const bnt = document.querySelector("#btn");
const output = document.querySelector("#output");


function fetchData() {
	const message = document.querySelector("#text").value.trim();
	const delayInput = document.querySelector("#delay").value.trim();
	const delay=Number(delayInput);

	if(message==="") throw new Error("plz enter the message; it can not be empty")
	if(delay==="" || !Number.isFinite(delay) || delay<0) throw new Error("Please enter a valid delay of 0 or more.");
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve(message);
		}, delay);
	})
}

async function start() {
	try{
		const data=await fetchData();
		if(!data) throw new Error;
		output.innerHTML=`<p>${data}</p>`;
	}
	catch(e){
		console.log("error",e);
	}
}


bnt.addEventListener("click",start)


