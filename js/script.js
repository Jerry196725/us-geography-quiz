document.querySelector("button").addEventListener("click", gradeQuiz);



function gradeQuiz(){
 console.log("Grading quiz…");
 const element = document.querySelector("#validationFdbk");
 if (element) {
     element.innerHTML = "";
 }


 score = 0;
 let q1Response = document.querySelector("#q1").value.toLowerCase();
 let q2Response = document.querySelector("#q2").value;
 let q4Response = document.querySelector("input[name=q4]:checked").value;
 let q5Response = document.querySelector("#q5").value.toLowerCase();
 let q7Response = document.querySelector("#q7").value;
 let q8Response = document.querySelector("input[name=q8]:checked").value;
 let q9Response = document.querySelector("#q9").value.toLowerCase();
 console.log(q1Response);

 
 $(document).ready(function(){
			
			var score = 0;
			
			
			$("button").on("click", gradeQuiz);
			displayQ4Choices();
			displayQ8Choices();
			
			
			function displayQ4Choices(){
				let q4ChoicesArray = ["Maine", "Rhode Island", "Maryland", "Delaware"];
				q4ChoicesArray = _.shuffle(q4ChoicesArray);
				for (let i = 0; i < q4ChoicesArray.length; i++) {
					$("#q4Choices").append(`<input type="radio" name="q4" id="${q4ChoicesArray[i]}" value="${q4ChoicesArray[i]}"> <label for="${q4ChoicesArray[i]}"> ${q4ChoicesArray[i]}</label><br>`);
				}
			}
			
			function displayQ8Choices(){
				let q8ChoicesArray = ["Death Valley, California", "Great Salt Lake, Utah", "New Orleans, Louisiana", "Salton Sea, California"];
				q8ChoicesArray = _.shuffle(q8ChoicesArray);
				for (let i = 0; i < q8ChoicesArray.length; i++) {
					$("#q8Choices").append(`<input type="radio" name="q8" id="q8_${i}" value="${q8ChoicesArray[i]}"> <label for="q8_${i}"> ${q8ChoicesArray[i]}</label><br>`);
				}
			}
			
			function isFormValid(){
				let isValid = true;
				if($("#q1").val() == ""){
					isValid = false;
					$("#validationFdbk").html("Question 1 was not answered");
				}
				return isValid;
			}
			
			function rightAnswer(index){
				$(`#q${index}Feedback`).html("Correct!");
				$(`#q${index}Feedback`).attr("class", "bg-success text-white p-2");
				$(`#markImg${index}`).html("✓");
				score += 10;
			}
			
			function wrongAnswer(index){
				$(`#q${index}Feedback`).html("Incorrect!");
				$(`#q${index}Feedback`).attr("class", "bg-warning text-white p-2");
				$(`#markImg${index}`).html("✗");
			}
			
			function gradeQuiz(){
				$("#validationFdbk").html(""); // resets validation feedback
				if (!isFormValid()) {
					return;
				}
				
				// Reset score
				score = 0;
				
				// Get responses
				let q1Response = $("#q1").val().toLowerCase();
				let q2Response = $("#q2").val();
				let q4Response = $("input[name=q4]:checked").val();
				let q5Response = $("#q5").val().toLowerCase();
				let q7Response = $("#q7").val();
				let q8Response = $("input[name=q8]:checked").val();
				let q9Response = $("#q9").val().toLowerCase();
				
				// Grading question 1
				if (q1Response == "sacramento") {
					rightAnswer(1);
				} else {
					wrongAnswer(1);
				}
				
				// Grading question 2
				if (q2Response == "mo") {
					rightAnswer(2);
				} else {
					wrongAnswer(2);
				}
				
				// Grading question 3
				if ($("#Jefferson").is(":checked") && $("#Roosevelt").is(":checked") && 
					!$("#Jackson").is(":checked") && !$("#Franklin").is(":checked")) {
					rightAnswer(3);
				} else {
					wrongAnswer(3);
				}
				
				// Grading question 4
				if (q4Response == "Rhode Island") {
					rightAnswer(4);
				} else {
					wrongAnswer(4);
				}
				
				// Grading question 5
				if (q5Response == "alaska") {
					rightAnswer(5);
				} else {
					wrongAnswer(5);
				}
				
				// Grading question 6
				if ($("#Superior").is(":checked") && $("#Michigan").is(":checked") && 
					$("#Huron").is(":checked") && $("#Erie").is(":checked") && 
					$("#Ontario").is(":checked") && !$("#Champlain").is(":checked")) {
					rightAnswer(6);
				} else {
					wrongAnswer(6);
				}
				
				// Grading question 7
				if (q7Response == "hawaii") {
					rightAnswer(7);
				} else {
					wrongAnswer(7);
				}
				
				// Grading question 8
				if (q8Response == "Death Valley, California") {
					rightAnswer(8);
				} else {
					wrongAnswer(8);
				}
				
				// Grading question 9
				if (q9Response.includes("appalachian")) {
					rightAnswer(9);
				} else {
					wrongAnswer(9);
				}
				
				// Grading question 10
				if ($("#Arizona").is(":checked") && $("#NewMexico").is(":checked") && 
					$("#Utah").is(":checked") && $("#Colorado").is(":checked") &&
					!$("#Nevada").is(":checked") && !$("#Texas").is(":checked")) {
					rightAnswer(10);
				} else {
					wrongAnswer(10);
				}
				
				$("#totalScore").html(`Your Score: ${score}/100`);

 				if (score >= 80) {
    					$("#totalScore").append("<br>Congratulations! Great job!");
 				}
 
 				let timesAttempted = localStorage.getItem("quizAttempts") || 0;
 				timesAttempted++;
 				localStorage.setItem("quizAttempts", timesAttempted);
				
			}
		});

 

}

