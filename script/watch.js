
function display_video() {
					
					document.getElementById("video").style.display= "block";
					
				}
function hidden(n){
	
	document.getElementById(n).style.display= "none" ;
}
function display_episode(num){
	

		
		  	switch (num){
				case 1 :
					document.getElementById(1).style.display= "block";
					break;
				case 2 :
					document.getElementById(2).style.display= "block";
					break;
				case 3 :
					document.getElementById(3).style.display= "block";
					break;
				case 4 :
					document.getElementById(4).style.display= "block";
					break;
				case 5 :
					document.getElementById(5).style.display= "block";
					break;				
				case 6 :
					document.getElementById(6).style.display= "block";
					break;				
				case 7 :
					document.getElementById(7).style.display= "block";
					break;				
				case 8 :
					document.getElementById(8).style.display= "block";
					break;				
				case 9 :
					document.getElementById(9).style.display= "block";
					break;		
				case 10 :
					document.getElementById(10).style.display= "block";
					break;				
				case 11 :
					document.getElementById(11).style.display= "block";
					break;				
				case 12 :
					document.getElementById(12).style.display= "block";
					break;				
				case 13 :
					document.getElementById(13).style.display= "block";
					break;				
				case 14 :
					document.getElementById(14).style.display= "block";
					break;				
				case 15 :
					document.getElementById(15).style.display= "block";
					break;				
				case 16 :
					document.getElementById(16).style.display= "block";
					break;				
				case 17 :
					document.getElementById(17).style.display= "block";
					break;				
				case 18 :
					document.getElementById(18).style.display= "block";
					break;				
				case 19 :
					document.getElementById(19).style.display= "block";
					break;				
				case 20 :
					document.getElementById(20).style.display= "block";
					break;				
				case 21 :
					document.getElementById(21).style.display= "block";
					break;				
				case 22 :
					document.getElementById(22).style.display= "block";
					break;
				case 23 :
					document.getElementById(23).style.display= "block";
					break;				
				case 24 :
					document.getElementById(24).style.display= "block";
					break;				
				case 25 :
					document.getElementById(25).style.display= "block";
					break;				
				case 26 :
					document.getElementById(26).style.display= "block";
					break;				
				case 27 :
					document.getElementById(27).style.display= "block";
					break;				
				case 28 :
					document.getElementById(28).style.display= "block";
					break;				
				case 29 :
					document.getElementById(29).style.display= "block";
					break;				
				case 30 :
					document.getElementById(30).style.display= "block";
					break;				
				case 31 :
					document.getElementById(31).style.display= "block";
					break;				
				case 32 :
					document.getElementById(32).style.display= "block";
					break;				
				case 33 :
					document.getElementById(33).style.display= "block";
					break;				
				case 34 :
					document.getElementById(34).style.display= "block";
					break;				
				case 35 :
					document.getElementById(35).style.display= "block";
					break;				
				case 36 :
					document.getElementById(36).style.display= "block";
					break;				
				case 37 :
					document.getElementById(37).style.display= "block";
					break;
									}
	   
				var x = 1 ;
		while (document.getElementById(x)){
			if( x!=num){
				hidden(x);
			}
			
	x++;
}
}
