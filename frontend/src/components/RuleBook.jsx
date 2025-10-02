import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ruleData = {
  "CHESS": {
    description: "RULES ARE COMMON FOR BOTH BOYS AND GIRLS",
    rules: [
      "ENSURE THAT EACH HOUSE NOMINATES 1 BOY AND 1 GIRL PARTICIPANT.",
      "EACH PLAYER STARTS WITH 10 MINUTES ON THEIR CLOCK.",
      "THE GAME FOLLOWS STANDARD CHESS RULES FOR PIECE MOVEMENTS AND CAPTURES.",
      "THE PLAYER MUST FINISH THEIR GAME WITHIN THE 10-MINUTE TIME LIMIT.",
      "IF A PLAYER'S TIME RUNS OUT BEFORE THEY MAKE A MOVE, THEY LOSE THE GAME, AND THEIR OPPONENT ADVANCES TO THE NEXT ROUND.",
      "THE MATCH IS DECIDED BASED ON THE STANDARD RULES OF WINNING, SUCH AS CHECKMATE, RESIGNATION, OR THE OPPONENT'S TIME RUNNING OUT.",
      "2 ILLEGAL MOVES RESULTS IN DISQUALIFICATION.",
      "THE DECISION OF JUDGE WILL BE FINAL."
    ]
  },
  "CARROMS": {
    rules: [
      "EACH TEAM CONSISTS OF TWO PLAYERS FROM EACH HOUSE.",
      "THE COMPETITION IS PLAYED IN A BEST-OF-THREE FORMAT.",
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
      "GAMES ARE PLAYED TO 14 POINTS, EXCEPT FOR THE FINALS, WHICH ARE PLAYED TO 21 POINTS.",
      "THE MATCH IS PLAYED AS BEST OF 3 GAMES.",
      "STANDARD RULES OF BADMINTON IS FOLLOWED.",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ],
    doubles: [
      "ENSURE THAT EACH HOUSE NOMINATES A TEAM OF 2 BOYS AND A TEAM OF 2 GIRLS PARTICIPANTS.",
      "GAMES ARE PLAYED TO 14 POINTS, EXCEPT FOR THE FINALS, WHICH ARE PLAYED TO 21 POINTS.",
      "THE MATCH IS PLAYED AS BEST OF 3 GAMES.",
      "STANDARD RULES OF BADMINTON IS FOLLOWED",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ],
    note: [
      "THE SAME PLAYERS MAY TAKE PART IN BOTH SINGLES AND DOUBLES.",
      "A PLAYER CANNOT PARTICIPATE MORE THAN 2 ITEMS."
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
      "GAMES ARE PLAYED TO 14 POINTS, EXCEPT FOR THE FINALS, WHICH ARE PLAYED TO 24 POINTS.",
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
    description: "RULES ARE COMMON FOR BOTH BOYS AND GIRLS",
    rules: [
      "1 PLAYER PER TEAM FOR EACH WEIGHT CATEGORY.",
      "PALM TO PALM WITH FULL KNUCKLE VISIBLE.",
      "SHOULDER OF EACH PLAYERS MUST BE IN A SQUARE POSITION.",
      "COMPETING WRISTS MUST BE STRAIGHT BEFORE START.",
      "GRIPPED HANDS MUST BE AT THE CENTRE.",
      "ELBOWS SHOULDN'T MOVE. MOVING THEM IS A FOUL.",
      "BODY SHOULD NOT TOUCH THE HANDS. THIS IS ALSO A FOUL.",
      "THUMB KNUCKLES MUST BE SHOWING",
      "SHOULDN'T PULL YOUR OPPONENTS TOWARDS YOURSELF. THIS LEADS TO WARNING.",
      "TWO WARNINGS LEADS TO A FOUL, 2 FOULS MEANS DISQUALIFIED.",
      "OPPONENTS THUMB KNUCKLES MUST BE COVERED.",
      "LOSING OR NEUTRAL POSITION SHOULDERS MUST NOT GO BELOW THE LEVEL OF COMPETING HANDS. THIS IS A FOUL.",
      "BEST OF 3.",
      "THE DECISION OF REFEREE WILL BE FINAL."
    ]
  }
}

export default function RuleBook() {
  const [selectedEvent, setSelectedEvent] = useState("CHESS")
  const navigate = useNavigate()

  const handleBackToHome = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen text-white mobile-optimized">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBackToHome}
            className="liquid-glass px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <span className="text-amber-200">← Back to Home</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-4xl md:text-5xl font-bold lunar-gradient-text mb-4">
              ASHVA Rule Book
            </h1>
            <p className="text-gray-300 text-lg">
              2025-26 Sports Events Rules & Regulations
            </p>
          </div>
          <div className="w-24"></div> {/* Spacer for balance */}
        </div>

        {/* Event Selection */}
        <div className="liquid-glass rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Select Event</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {Object.keys(ruleData).map((event) => (
              <button
                key={event}
                onClick={() => setSelectedEvent(event)}
                className={`sub-category-btn p-4 rounded-xl text-center transition-all ${
                  selectedEvent === event ? 'active' : ''
                }`}
              >
                <span className="text-amber-200 font-medium">{event}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Rules Display */}
        <div className="liquid-glass rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">🏆</span>
            </div>
            <h2 className="text-3xl font-bold text-white">{selectedEvent}</h2>
          </div>

          {ruleData[selectedEvent].description && (
            <div className="mb-6">
              <p className="text-amber-300 font-semibold text-lg">
                {ruleData[selectedEvent].description}
              </p>
            </div>
          )}

          {/* Main Rules */}
          <div className="space-y-4">
            {ruleData[selectedEvent].rules && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Rules</h3>
                <ul className="space-y-3">
                  {ruleData[selectedEvent].rules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-400 mt-1">•</span>
                      <span className="text-gray-300">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Badminton Specific Sections */}
            {selectedEvent === "BADMINTON" && (
              <>
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Singles</h3>
                  <ul className="space-y-3">
                    {ruleData[selectedEvent].singles.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-amber-400 mt-1">•</span>
                        <span className="text-gray-300">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Doubles</h3>
                  <ul className="space-y-3">
                    {ruleData[selectedEvent].doubles.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-amber-400 mt-1">•</span>
                        <span className="text-gray-300">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Note</h3>
                  <ul className="space-y-3">
                    {ruleData[selectedEvent].note.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-amber-400 mt-1">•</span>
                        <span className="text-gray-300">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {/* Rubik's Cube Average Format */}
            {selectedEvent === "RUBIK'S CUBE" && ruleData[selectedEvent].averageFormat && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Average Time Format</h3>
                <ul className="space-y-3">
                  {ruleData[selectedEvent].averageFormat.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-400 mt-1">•</span>
                      <span className="text-gray-300">{rule}</span>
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