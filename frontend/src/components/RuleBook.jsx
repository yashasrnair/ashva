import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ruleData = {
  "CHESS": {
    description: "RULES ARE COMMON FOR BOTH BOYS AND GIRLS",
    rules: [
      "ENSURE THAT EACH HOUSE NOMINATES 1 BOY AND 1 GIRL PARTICIPANT.",
      "PENALTY RULES WILL BE FOLLOWED AS PER THE STANDATD RULES OF CHESS.",
      "EACH PLAYER STARTS WITH 10 MINUTES ON THEIR CLOCK.",
      "THE GAME FOLLOWS STANDARD CHESS RULES FOR PIECE MOVEMENTS AND CAPTURES.",
      "THE PLAYER MUST FINISH THEIR GAME WITHIN THE 10-MINUTE TIME LIMIT.",
      "IF A PLAYER'S TIME RUNS OUT BEFORE THEY MAKE A MOVE, THEY LOSE THE GAME, AND THEIR OPPONENT ADVANCES TO THE NEXT ROUND.",
      "THE MATCH IS DECIDED BASED ON THE STANDARD RULES OF WINNING, SUCH AS CHECKМАТЕ, RESIGNATION, OR THE OPPONENT'S TIME RUNNING OUT.",
      "2 ILLEGAL MOVES RESULTS IN DISQUALIFICATION.",
      "THE DECISION OF JUDGE WILL BE FINAL."
    ]
  },
  "CARROMS": {
    rules: [
      "EACH TEAM CONSISTS OF TWO PLAYERS FROM EACH HOUSE.",
      "PLAYERS TAKE TURNS ALTERNATELY WITHIN EACH TEAM.",
      "PENALTIES APPLY FOR FOULS OR ILLEGAL MOVES.",
      "THE TEAM WITH THE HIGHEST POINTS WINS EACH GAME, WITH THE FIRST TEAM TO WIN TWO GAMES MOVING ON TO THE NEXT ROUND.",
      "THE DECISION OF JUDGE WILL BE FINAL."
    ]
  },
  "RUBIK'S CUBE": {
    rules: [
      "TWO PARTICIPANTS FROM EACH HOUSE.",
      "EIGHT PARTICIPANTS COMPETE, AND THE FOUR WITH THE SHORTEST SOLVING TIMES ARE SELECTED TO ADVANCE TO THE NEXT ROUND.",
      "IN THE NEXT ROUND, THE AVERAGE TIME FORMAT IS FOLLOWED.",
      "THE DECISION OF JUDGE WILL BE FINAL."
    ],
    averageFormat: [
      "EACH PARTICIPANT IS GIVEN THREE ATTEMPTS TO SOLVE THE RUBIK'S CUBE.",
      "THE WINNER IS DETERMINED BASED ON THE AVERAGE TIME OF THE THREE SOLVES FOR EACH PARTICIPANT.",
      "THE HOUSE WITH THE PARTICIPANT ACHIEVING THE LOWEST AVERAGE TIME IS DECLARED THE WINNER."
    ]
  },
  "BADMINTON": {
    singles: [
      "ENSURE THAT EACH HOUSE NOMINATES 1 BOY AND 1 GIRL PARTICIPANT.",
      "GAMES ARE PLAYED TO 31 POINTS, EXCEPT FOR THE FINALS, WHICH ARE PLAYED TO 21 POINTS.",
      "THE QUARTER IS OF SINGLE MATCH AND THE FINAL IS OF BEST OF 3 GAMES.",
      "STANDARD RULES OF BADMINTON IS FOLLOWED.",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ],
    doubles: [
      "ENSURE THAT EACH HOUSE NOMINATES A TEAM OF 2 BOYS AND A TEAM OF 2 GIRLS PARTICIPANTS.",
      "GAMES ARE PLAYED TO 31 POINTS, EXCEPT FOR THE FINALS, WHICH ARE PLAYED TO 21 POINTS.",
      "THE QUARTER IS OF SINGLE MATCH AND THE FINAL IS OF BEST OF 3 GAMES.",
      "STANDARD RULES OF BADMINTON IS FOLLOWED",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ],
    note: [
      "THE SAME PLAYERS MAY TAKE PART IN BOTH SINGLES AND DOUBLES."
    ]
  },
  "VOLLEYBALL": {
    rules: [
      "6 PLAYERS WITH 3 SUBS",
      "GAME WILL BE CONDUCTED IN RALLY POINTS.",
      "THE SERVE SHOULD BE DONE FROM OUTSIDE THE BOX AND THE SERVER SHOULDN'T TOUCH THE LINE WHILE SERVING.",
      "THE PLAYERS AREN'T ALLOWED TO TOUCH THE NET DURING THE GAME",
      "EVERY TOUCH WILL BE CONSIDERED A FOUL.",
      "DURING A RALLY EACH TEAM WILL ONLY GET 3 TOUCHES TO PASS THE BALL ONTO THE OTHER SIDE OF THE COURT. MORE THAN 3 TOUCHES IS A POINT FOR THE OPPOSITION TEAM.",
      "IT IS ILLEGAL TO HOLD THE BALL.",
      "A PLAYER MAY ONLY TOUCH THE BALL ONCE CONTINUOUSLY DURING A RALLY BEFORE PASSING IT TO THE OTHER SIDE, A BLOCK ISN'T CONSIDERED AS A TOUCH.",
      "BALL HITTING THE BOUNDARY LINE IS IN.",
      "IT IS LEGAL TO CONTACT THE BALL WITH ANY PART OF THE PLAYERS BODY ONCE BEFORE THE BALL IS PASSED ON TO THE OTHER SIDE.",
      "CROSSING THE CENTRE LINE WITH ANY PART OF YOUR BODY IS A FOUL, EXCEPT YOUR FEET AND YOUR HANDS WHERE IT'S ONLY CONSIDERED A FOUL IF THEY CROSS COMPLETELY.",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ]
  },
  "5'S FOOTBALL": {
    rules: [
      "A MATCH LAST FOR 14 MINUTES. (2 HALVES OF 7 MINUTES EACH)",
      "A TEAM SHOULD CONSIST OF 8 PLAYERS AND IT INCLUDES 3 SUBS.",
      "A THROW LINE OUT WILL BE TREATED AS A KICK FROM THE THROW LINE, NOT A STANDARD THROW-IN.",
      "SUBSTITUTIONS USUALLY \"ROLL-ON, ROLL-OFF\", (UNLIMITED) DURING STOPPAGES. THE ONCOMING PLAYER MUST NOT ENTER THE FIELD UNTIL THE OTHER PLAYER HAS LEFT.",
      "THE REFEREE'S DECISION WILL BE FINAL."
    ]
  },
  "THROWBALL": {
    rules: [
      "6 PLAYERS WITH 3 SUBSTITUTIONS.",
      "SHOULD CATCH THE BALL ABOVE THE SHOULDER LEVEL.",
      "LINE CUT IS FOUL AT ALL TIMES.",
      "NO BODY TOUCH, DOUBLE TOUCH ALLOWED.",
      "SERVE SHOULD LAND OUTSIDE THE BOX FROM THE NET.",
      "PUSH AND SHIFTING IS OKAY.",
      "AFTER CATCHING BALL SHOULDN'T GO BELOW THE SHOULDER LEVEL (CARRY).",
      "SERVE SHOULD BE COMPLETED 5 SECONDS AFTER THE WHISTLE.",
      "AFTER CATCHING THE BALL IT SHOULD BE THROWN BACK WITHIN 3 SECONDS.",
      "THE BALL SHOULDN'T TOUCH THE NET WHILE SERVING.",
      "GAMES ARE PLAYED TO 15 POINTS, EXCEPT FOR THE FINALS, WHICH ARE PLAYED TO 25 POINTS.",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ]
  },
  "CRICKET": {
    rules: [
      "A TEAM OF 11 PLAYERS ARE PERMITTED FROM EACH HOUSE.",
      "A MATCH LASTS FOR 6 OVERS.",
      "ONLY TWO BOWLERS ARE PERMITTED TO BOWL TWO OVERS, WHILE THE REMAINING BOWLERS ARE ALLOWED TO BOWL ONLY ONE OVER EACH.",
      "DECISION OF UMPIRE WILL BE FINAL."
    ]
  },
  "FOOTBALL": {
    rules: [
      "A TEAM OF 16 PLAYERS ARE PERMITTED FROM EACH HOUSE (INCLUDES 5 SUBSTITUTES)",
      "A MATCH LASTS FOR 20 MINUTES.",
      "5 SUBSTITUTIONS SHOULD BE COMPLETED WITHIN 3 TIMES.",
      "DECISION OF REFEREE WILL BE FINAL."
    ]
  },
  "ARM WRESTLING": {
    rules: [
      "THERE IS NO TIME LIMIT TO A MATCH BUT A REFEREE MAY CALL A HALT TO THE MATCH IF ONE OR BOTH COMPETITORS ARE IN HIS OPINION NOT IN A FIT STATE TO CARRY ON.",
      "THE COMPETITORS SHOULD APPROACH THE TABLE, MAKE THEMSELVES COMFORTABLE AND THEN GRIP THEIR OPPONENT'S HAND. THE GRIP SHOULD BE PALM TO PALM WITH THE THUMB KNUCKLE VISIBLE. THE COMPETITORS' OTHER HANDS SHOULD GRIP THEIR RESPECTIVE HAND PEG.",
      "COMPETITORS CAN CHOOSE TO START A MATCH IN THE REFEREE'S GRIP OR IN A STRIP BUT BOTH COMPETITORS MUST AGREE TO THIS.",
      "ONCE THE REFEREES ARE HAPPY WITH THE GRIP FROM BOTH COMPETITORS, THE CONTEST WILL BEGIN. EACH COMPETITOR SHOULD ATTEMPT TO PIN THEIR OPPONENT'S ARM TO THE WINNING SDE.",
      "PRESSURE SHOULD BE IN A SIDEWAYS CAPACITY TO FORCE THEIR OPPONENT'S HAND TO THE WINNING SIDE. BACK PRESSURE IN AN ATTEMPT TO DRAG THE OPPONENT OFF TOWARD THE CENTRE OF THE TABLE IS NOT ALLOWED.",
      "THE MATCH IS WON WHEN ONE COMPETITOR PINS THEIR OPPONENT'S HAND TO THE WINNING SIDE.",
      "A VALID PIN IS WHEN ANY PART OF THE COMPETITOR'S NATURAL WRIST TOUCHES THE WINNING SIDE.",
      "THERE ARE NUMEROUS FOULS THAT CAN BE COMMITTED IN ARM WRESTLING, THESE INCLUDE TOUCHING A PART OF YOUR OWN BODY DURING THE MATCH, CROSSING THEIR SHOULDER INTO THE OPPOSITION AREA, DROPPING THE SHOULDER BELOW THE HEIGHT OF THE WINNING SIDE, FOUL LANGUAGE, ABUSE OR POOR SPORTSMANSHIP TO NAME A FEW.",
      "ONE WARNING ONE FOUL AND TWO FOUL EQUALS DISQUALIFICATION MEANING THAT THEIR OPPONENT IMMEDIATELY WINS THE MATCH."
    ]
  }
}

export default function RuleBook() {
  const [selectedEvent, setSelectedEvent] = useState("CHESS")
  const navigate = useNavigate()

  return (
    <div className="min-h-screen text-white text-sm sm:text-base mobile-optimized">
      <div className="max-w-6xl mx-auto px-4 py-8 ">
        
        {/* Header - No Back Button, Single Line */}
        <div className="text-center mb-8">
          <h1 style={{ fontFamily: 'Aton, sans-serif',fontSize: '3rem'}} className="text-2xl sm:text-5xl font-bold gold-gradient-text mb-2 whitespace-nowrap overflow-hidden text-overflow-ellipsis">
            Rule Book
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm whitespace-nowrap overflow-hidden text-overflow-ellipsis">
            2026 Rules & Regulations
          </p>
        </div>

        {/* Event Selection - Horizontal Scroll on Mobile */}
        <div className="liquid-glass rounded-xl p-4 mb-6">
          <h2 className="text-xl font-bold text-white mb-3">Select Event</h2>
          <div className="flex overflow-x-auto gap-2 pb-2 md:grid md:grid-cols-4 md:gap-3 hide-scrollbar">
            {Object.keys(ruleData).map((event) => (
              <button
                key={event}
                onClick={() => setSelectedEvent(event)}
                className={`sub-category-btn px-4 py-3 rounded-lg text-center transition-all whitespace-nowrap flex-shrink-0 text-sm ${
                  selectedEvent === event ? 'active' : ''
                }`}
              >
                <span className="text-amber-200 font-medium">{event}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Rules Display */}
        <div className="liquid-glass rounded-xl p-4 sm:p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">🏆</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white truncate">{selectedEvent}</h2>
          </div>

          {ruleData[selectedEvent].description && (
            <div className="mb-6">
              <p className="text-amber-300 font-semibold text-sm sm:text-lg">
                {ruleData[selectedEvent].description}
              </p>
            </div>
          )}

          {/* Main Rules */}
          <div className="space-y-4">
            {ruleData[selectedEvent].rules && (
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Rules</h3>
                <ul className="space-y-2">
                  {ruleData[selectedEvent].rules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-400 mt-1 text-xs">•</span>
                      <span className="text-gray-300 text-sm sm:text-base">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Badminton Specific Sections */}
            {selectedEvent === "BADMINTON" && (
              <>
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Singles</h3>
                  <ul className="space-y-2">
                    {ruleData[selectedEvent].singles.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-amber-400 mt-1 text-xs">•</span>
                        <span className="text-gray-300 text-sm sm:text-base">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Doubles</h3>
                  <ul className="space-y-2">
                    {ruleData[selectedEvent].doubles.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-amber-400 mt-1 text-xs">•</span>
                        <span className="text-gray-300 text-sm sm:text-base">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Note</h3>
                  <ul className="space-y-2">
                    {ruleData[selectedEvent].note.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-amber-400 mt-1 text-xs">•</span>
                        <span className="text-gray-300 text-sm sm:text-base">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {/* Rubik's Cube Average Format */}
            {selectedEvent === "RUBIKS_CUBE" && ruleData[selectedEvent].averageFormat && (
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Average Time Format</h3>
                <ul className="space-y-2">
                  {ruleData[selectedEvent].averageFormat.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-400 mt-1 text-xs">•</span>
                      <span className="text-gray-300 text-sm sm:text-base">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}