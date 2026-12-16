const bnt = document.querySelector("#btn");
const output = document.querySelector("#output");


function fetchData() {
	const message = document.querySelector("#text").value.trim();
	const delay = Number(document.querySelector("#delay").value.trim());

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


