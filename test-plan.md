
==========================================================
=========TEST PLAN - FIND YOUR HAT ('index.js')	==========

A. LAUNCH THE GAME		

No	Action	                                         Expected Result	                                           Pass/Fail
--------------------------------------------------------------------------------------------------------------------------------------	

1	Welcome banner appears	                         `"************WELCOME TO FIND YOUR HAT************"` appears 	
2	Can you see the player, the hat and the holes?	 The player '*' visible at (0,0). The hat (^) visible.	
3	The holes ("0") are visible. 	                 Average 20% holes acceptance	
4	Multiple times launched	                         No errors on launching each time	
5	Count the rows and columns	                     The Fields Map 10 rows *10 column visible	

B. OUT OF MAP	

No	Action	                                         Expected Result	                        Pass/Fail
----------------------------------------------------------------------------------------------------------		
1	Player at (0,0), player pressed 'W' (up)	     Stepped out of the platform. Game over	
2	Player at (0,0), player pressed 'A' (left)	     Stepped out of the platform. Game over	
3	Player at (0,9), player pressed 'D' (right)	     Stepped out of the platform. Game over	
4	Player at (9,0), player pressed 'S' (down)	     Stepped out of the platform. Game over	
5	Player at (9,9), player pressed 'D' (right)	     Stepped out of the platform. Game over	
6	Player at (9,9), player pressed 'S' (down)	     Stepped out of the platform. Game over	

C. INPUT VALIDATION			

No	Action	                             Expected Result	                        Pass/Fail
----------------------------------------------------------------------------------------------
1	Type 'w' + Enter	                 Moves up 1 row; "You moved up." 	
2	Type 'W' + Enter	                 Moves up 1 row; "You moved up." 	
3	Type 's' + Enter	                 Moves down; "You moved down." 	
4	Type 'S' + Enter	                 Moves down; "You moved down." 	
5	Type 'a' + Enter	                 Moves left; "You moved left." 	
6	Type 'A' + Enter	                 Moves left; "You moved left." 	
7	Type 'd' + Enter	                 Moves right; "You moved right." 	
8	Type 'D' + Enter	                 Moves right; "You moved right." 	
9	Type 'q' + Enter	                 Game ends; "You have quit the game." 	
10	Type 'Q' + Enter	                 Game ends; "You have quit the game." 	
11	Type '5' + Enter	                 "Invalid entry"; game continues	
12	Press ENTER only	                 "Invalid entry"; game continues	
13	Type string 'asfd' + Enter	         "Invalid entry"; game continues	
14	Type ' '(space) + Enter	             "Invalid entry"; game continues	
15	Press Ctr+C	                         Exit the game properly	


D. NORMAL MOVEMENT ON GRASS	

No	Action	                                                      Expected Result	                        Pass/Fail
---------------------------------------------------------------------------------------------------------------------------------------------	

1	Player at (0,0). (1,0) is GRASS, press S(down)	              Player now at (1,0), previous player position at 0,0 become GRASS	
2	Player at (1,0). Press W(up)	                              Player returns to (0,0), previous player position at 1,0 becomes GRASS	
3	Player at (0,0). (0,1) is GRASS, press D(right)	              Player at (0,1), previous player position at 0,1 at becomes GRASS	
4	Player at (0,0). (1,0) is GRASS, press S(down)		
5	Player makes 5 consecutive grass moves	                      locationX, locationY update	

E. END GAME	

No	Action	                                         Expected Result	                                           Pass/Fail
--------------------------------------------------------------------------------------------------------------------------------------	
		
1	Move into HOLE ('0')	                         Map shows '*' on the hole square, FEEDBACK_LOSE_MSG "You fell into a hole. Game over." Game exits.	
2	Move onto HAT ('^')	                             Map shows player '*' on hat position, FEEDBACK_WIN_MSG "Congratulations, you won!" . Game exits.	
3	Quit by pressing 'q' or 'Q'	                     Game Ends	
            
