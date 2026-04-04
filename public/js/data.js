// UIL Social Studies 2025-2026 Study Data
// Topic: The Global Cold War and Its Fallout: From Yalta to Malta
// Primary Book: Nuclear Folly: A History of the Cuban Missile Crisis by Serhii Plokhy

const DATA = {

  // ============================================================
  // KEY INDIVIDUALS
  // ============================================================
  individuals: [
    { name: "Adenauer, Konrad", desc: "First Chancellor of West Germany (1949-1963). Oversaw post-war recovery, aligned West Germany firmly with NATO and Western Europe, and pursued reconciliation with France.", category: "Western Leaders" },
    { name: "Allende, Salvador", desc: "Marxist president of Chile (1970-1973). First democratically elected socialist head of state in Latin America; overthrown in a CIA-backed coup led by Augusto Pinochet.", category: "Latin American Leaders" },
    { name: "Ames, Aldrich", desc: "CIA officer who spied for the Soviet Union from 1985-1994. His betrayal led to the exposure and execution of numerous U.S. assets in the USSR.", category: "Espionage" },
    { name: "Andropov, Yuri", desc: "Soviet leader (1982-1984) and former KGB chairman. Oversaw Operation RYAN and the Soviet response to NATO exercises. Died after only 15 months in power.", category: "Soviet Leaders" },
    { name: "Arbenz, Jacobo", desc: "President of Guatemala (1951-1954). His land reform threatened United Fruit Company interests; overthrown by CIA's Operation PBSuccess.", category: "Latin American Leaders" },
    { name: "Baruch, Bernard", desc: "U.S. representative to the UN Atomic Energy Commission. Proposed the Baruch Plan (1946) for international control of atomic energy, rejected by the Soviets.", category: "U.S. Leaders" },
    { name: "Beria, Lavrenti", desc: "Head of the Soviet secret police (NKVD/MVD) under Stalin. Oversaw Soviet atomic bomb project. Arrested and executed after Stalin's death in 1953.", category: "Soviet Leaders" },
    { name: "Bevin, Ernest", desc: "British Foreign Secretary (1945-1951). Helped create NATO, supported the Marshall Plan, and advocated for Western European defense cooperation.", category: "Western Leaders" },
    { name: "Blake, George", desc: "British MI6 officer who was a double agent for the Soviet Union. Betrayed hundreds of Western agents to the KGB before his exposure in 1961.", category: "Espionage" },
    { name: "Brandt, Willy", desc: "Chancellor of West Germany (1969-1974). Architect of Ostpolitik, which sought normalized relations with East Germany and Eastern Europe. Won Nobel Peace Prize in 1971.", category: "Western Leaders" },
    { name: "Brezhnev, Leonid", desc: "Soviet leader (1964-1982). Oversaw detente with the West, the invasion of Czechoslovakia (1968), and Afghanistan (1979). Issued the Brezhnev Doctrine justifying intervention in socialist states.", category: "Soviet Leaders" },
    { name: "Castillo Armas, Carlos", desc: "Guatemalan military officer installed as president after the CIA-backed coup (Operation PBSuccess) overthrew Arbenz in 1954. Assassinated in 1957.", category: "Latin American Leaders" },
    { name: "Castro, Fidel", desc: "Cuban revolutionary who overthrew Batista in 1959 and established a communist state. Central figure in the Cuban Missile Crisis and Bay of Pigs invasion. Allied Cuba with the USSR.", category: "Latin American Leaders" },
    { name: "Ceausescu, Nicolae", desc: "Communist dictator of Romania (1965-1989). Pursued independent foreign policy from Moscow but ran an oppressive domestic regime. Overthrown and executed in December 1989.", category: "Eastern Bloc Leaders" },
    { name: "Chiang Kai-shek", desc: "Leader of Nationalist China (ROC). Lost the Chinese Civil War to Mao's communists in 1949 and retreated to Taiwan, where he maintained the ROC government.", category: "Asian Leaders" },
    { name: "Chernenko, Konstantin", desc: "Soviet leader (1984-1985). Brief tenure between Andropov and Gorbachev. Maintained hardline policies and boycotted the 1984 Los Angeles Olympics.", category: "Soviet Leaders" },
    { name: "Churchill, Winston", desc: "British PM during WWII and again 1951-1955. Delivered the 'Iron Curtain' speech at Fulton, Missouri in 1946, warning of Soviet expansion across Eastern Europe.", category: "Western Leaders" },
    { name: "Clay, Lucius D.", desc: "U.S. Military Governor of Germany (1947-1949). Organized the Berlin Airlift in response to the Soviet blockade, supplying West Berlin by air for nearly a year.", category: "U.S. Leaders" },
    { name: "De Gaulle, Charles", desc: "President of France (1959-1969). Withdrew France from NATO's military command, pursued independent nuclear deterrent (force de frappe), and recognized the PRC.", category: "Western Leaders" },
    { name: "Deng Xiaoping", desc: "Chinese paramount leader (1978-1989). Opened China to market reforms while maintaining Communist Party control. Ordered the Tiananmen Square crackdown in 1989.", category: "Asian Leaders" },
    { name: "Dobrynin, Anatoly", desc: "Soviet Ambassador to the U.S. (1962-1986). Key back-channel communicator during the Cuban Missile Crisis and throughout the Cold War.", category: "Soviet Leaders" },
    { name: "Dubcek, Alexander", desc: "Leader of Czechoslovakia during the Prague Spring (1968). Promoted 'Socialism with a Human Face' before the Soviet-led Warsaw Pact invasion crushed reforms.", category: "Eastern Bloc Leaders" },
    { name: "Dulles, Allen", desc: "Director of the CIA (1953-1961). Oversaw covert operations in Guatemala, Iran, and Cuba (Bay of Pigs). Dismissed by Kennedy after the Bay of Pigs failure.", category: "U.S. Leaders" },
    { name: "Dulles, John Foster", desc: "U.S. Secretary of State (1953-1959) under Eisenhower. Advocated 'massive retaliation' and 'brinkmanship' as Cold War strategies. Brother of Allen Dulles.", category: "U.S. Leaders" },
    { name: "Fuchs, Klaus", desc: "German-born British physicist who passed atomic bomb secrets to the Soviet Union during the Manhattan Project. His espionage accelerated the Soviet nuclear program.", category: "Espionage" },
    { name: "Gomulka, Wladyslaw", desc: "Polish communist leader who returned to power in 1956 during the Polish October. Pursued a slightly more independent course from Moscow while maintaining communist rule.", category: "Eastern Bloc Leaders" },
    { name: "Gorbachev, Mikhail", desc: "Last Soviet leader (1985-1991). Introduced glasnost (openness) and perestroika (restructuring). His reforms unintentionally led to the dissolution of the USSR. Won Nobel Peace Prize 1990.", category: "Soviet Leaders" },
    { name: "Gordievsky, Oleg", desc: "KGB colonel who served as a double agent for British MI6. Provided crucial intelligence about Operation RYAN and Soviet paranoia during Able Archer 83.", category: "Espionage" },
    { name: "Gottwald, Klement", desc: "Led the communist coup in Czechoslovakia in February 1948. Became the first communist president of Czechoslovakia after non-communists resigned in protest.", category: "Eastern Bloc Leaders" },
    { name: "Gromyko, Andrei", desc: "Soviet Foreign Minister (1957-1985). Known as 'Mr. Nyet' for his hardline negotiating style. Served under multiple Soviet leaders from Khrushchev to Gorbachev.", category: "Soviet Leaders" },
    { name: "Guevara, Ernesto 'Che'", desc: "Argentine-born Marxist revolutionary who helped Castro overthrow Batista in Cuba. Became an icon of revolutionary movements worldwide. Killed in Bolivia in 1967.", category: "Latin American Leaders" },
    { name: "Ho Chi Minh", desc: "Vietnamese communist leader who declared independence in 1945. Led North Vietnam against the French and then the Americans. The Ho Chi Minh Trail was named for him.", category: "Asian Leaders" },
    { name: "Honecker, Erich", desc: "Leader of East Germany (1971-1989). Oversaw construction of the Berlin Wall in 1961 as security secretary. Forced from power weeks before the Wall fell in November 1989.", category: "Eastern Bloc Leaders" },
    { name: "Hoxha, Enver", desc: "Communist dictator of Albania (1944-1985). Broke with both the USSR and China, maintaining an extremely isolationist and repressive Stalinist regime.", category: "Eastern Bloc Leaders" },
    { name: "Jaruzelski, Wojciech", desc: "Polish communist leader who declared martial law in December 1981 to crush the Solidarity movement. Later negotiated the transition to democracy in 1989.", category: "Eastern Bloc Leaders" },
    { name: "Kennan, George", desc: "U.S. diplomat who authored the 'Long Telegram' (1946) and the 'X Article' (1947), articulating the containment policy that became the foundation of U.S. Cold War strategy.", category: "U.S. Leaders" },
    { name: "Kohl, Helmut", desc: "Chancellor of West Germany (1982-1998). Oversaw German reunification in 1990. Negotiated the Treaty on the Final Settlement with Respect to Germany.", category: "Western Leaders" },
    { name: "Khrushchev, Nikita", desc: "Soviet leader (1953-1964). Denounced Stalin, crushed the Hungarian Uprising, precipitated the Berlin Crisis, and placed missiles in Cuba leading to the Cuban Missile Crisis.", category: "Soviet Leaders" },
    { name: "Kim Il Sung", desc: "Founder and leader of North Korea (1948-1994). Launched the Korean War by invading South Korea in June 1950 with Soviet and Chinese backing.", category: "Asian Leaders" },
    { name: "Kissinger, Henry", desc: "U.S. National Security Advisor and Secretary of State under Nixon and Ford. Architect of detente, rapprochement with China, and the Paris Peace Accords ending U.S. involvement in Vietnam.", category: "U.S. Leaders" },
    { name: "Kosygin, Aleksei", desc: "Soviet Premier (1964-1980). Shared power with Brezhnev. Met with LBJ at the Glassboro Summit (1967) and was involved in negotiations during the Six-Day War.", category: "Soviet Leaders" },
    { name: "Le Duc Tho", desc: "North Vietnamese diplomat who negotiated the Paris Peace Accords (1973) with Henry Kissinger. Declined the Nobel Peace Prize, saying peace had not been achieved in Vietnam.", category: "Asian Leaders" },
    { name: "LeMay, Curtis", desc: "U.S. Air Force general who led the Strategic Air Command. Advocated aggressive military action during the Cuban Missile Crisis, including bombing Cuba.", category: "U.S. Leaders" },
    { name: "Lumumba, Patrice", desc: "First democratically elected Prime Minister of the Congo (1960). Overthrown and assassinated with CIA and Belgian involvement, becoming a symbol of anti-colonial struggle.", category: "African Leaders" },
    { name: "Madame Nhu", desc: "De facto First Lady of South Vietnam under Ngo Dinh Diem. Known for controversial remarks about the Buddhist crisis, calling monk self-immolations 'barbecues.'", category: "Asian Leaders" },
    { name: "Malenkov, Georgi", desc: "Brief Soviet leader after Stalin's death (1953). Initially proposed a 'New Course' of peaceful coexistence before being outmaneuvered by Khrushchev.", category: "Soviet Leaders" },
    { name: "Mao Zedong", desc: "Communist leader who established the People's Republic of China in 1949. Launched the Great Leap Forward and Cultural Revolution. Split with the Soviet Union in the Sino-Soviet rift.", category: "Asian Leaders" },
    { name: "Thatcher, Margaret", desc: "British PM (1979-1990). Close ally of Reagan in confronting the Soviet Union. Supported NATO missile deployment and recognized Gorbachev as someone she could 'do business with.'", category: "Western Leaders" },
    { name: "Marshall, George", desc: "U.S. Secretary of State who proposed the Marshall Plan (1947) providing $13 billion in economic aid to rebuild Western Europe and counter Soviet influence.", category: "U.S. Leaders" },
    { name: "Masaryk, Jan", desc: "Czechoslovak Foreign Minister found dead in 1948 shortly after the communist coup. His death—officially suicide but widely suspected as murder—symbolized the fall of democracy in Eastern Europe.", category: "Eastern Bloc Leaders" },
    { name: "Massie, Suzanne", desc: "American author and Russia scholar who advised President Reagan on Russian culture. Taught him the Russian proverb 'Trust, but verify' used in arms negotiations.", category: "U.S. Leaders" },
    { name: "McNamara, Robert", desc: "U.S. Secretary of Defense (1961-1968) under Kennedy and Johnson. Key figure in the Cuban Missile Crisis and Vietnam War escalation. Later expressed regret about Vietnam.", category: "U.S. Leaders" },
    { name: "Mielke, Erich", desc: "Head of the East German Stasi (secret police) from 1957-1989. Built one of the most pervasive surveillance states in history with a vast network of informants.", category: "Eastern Bloc Leaders" },
    { name: "Meir, Golda", desc: "Prime Minister of Israel (1969-1974). Pressed for peace through diplomacy, meeting with leaders including Ceausescu and Brandt. Led Israel during the Yom Kippur War.", category: "Middle Eastern Leaders" },
    { name: "Molotov, Vyacheslav", desc: "Soviet Foreign Minister under Stalin. Signed the Molotov-Ribbentrop Pact (1939) and opposed the Marshall Plan. Removed by Khrushchev in 1957.", category: "Soviet Leaders" },
    { name: "Mosaddegh, Mohammad", desc: "Iranian Prime Minister (1951-1953) who nationalized the Iranian oil industry. Overthrown by the CIA/MI6-backed coup (Operation Ajax/Boot) in 1953.", category: "Middle Eastern Leaders" },
    { name: "Nagy, Imre", desc: "Hungarian Prime Minister during the 1956 uprising. Declared Hungary's withdrawal from the Warsaw Pact. Executed by the Soviets in 1958 after the uprising was crushed.", category: "Eastern Bloc Leaders" },
    { name: "Nasser, Gamal Abdel", desc: "President of Egypt (1956-1970). Nationalized the Suez Canal, triggering the Suez Crisis. Leader of pan-Arab nationalism and the Non-Aligned Movement.", category: "Middle Eastern Leaders" },
    { name: "Neto, Agostinho", desc: "First president of Angola (1975-1979). Led the MPLA, a Marxist movement, in the Angolan Civil War with support from Cuba and the Soviet Union.", category: "African Leaders" },
    { name: "Ngo Dinh Diem", desc: "First president of South Vietnam (1955-1963). U.S.-backed leader whose authoritarian rule and persecution of Buddhists led to his overthrow and assassination in a CIA-supported coup.", category: "Asian Leaders" },
    { name: "Nkrumah, Kwame", desc: "First president of Ghana and pan-African leader. Advocated for African unity and non-alignment during the Cold War. Overthrown in a 1966 coup.", category: "African Leaders" },
    { name: "Pahlavi, Mohammad Reza", desc: "Shah of Iran (1941-1979). Restored to power by the CIA-backed coup in 1953. Overthrown in the 1979 Islamic Revolution led by Ayatollah Khomeini.", category: "Middle Eastern Leaders" },
    { name: "Penkovsky, Oleg", desc: "Soviet military intelligence (GRU) colonel who provided critical intelligence to the CIA and MI6, including information vital during the Cuban Missile Crisis. Executed in 1963.", category: "Espionage" },
    { name: "Petrov, Stanislav", desc: "Soviet officer who, on September 26, 1983, correctly judged a satellite warning of incoming U.S. missiles as a false alarm, potentially averting nuclear war.", category: "Soviet Leaders" },
    { name: "Philby, Harold 'Kim'", desc: "Senior British intelligence officer (MI6) who was a Soviet double agent and member of the Cambridge Five spy ring. Defected to the USSR in 1963.", category: "Espionage" },
    { name: "Pinochet, Augusto", desc: "Chilean military dictator (1973-1990). Seized power from Allende in a U.S.-supported coup. His regime was marked by human rights abuses and free-market economic reforms.", category: "Latin American Leaders" },
    { name: "Reuter, Ernst", desc: "Mayor of West Berlin during the Berlin Blockade (1948-1949). Rallied West Berliners with his famous speech urging the world not to abandon the city.", category: "Western Leaders" },
    { name: "Rhee, Syngman", desc: "First president of South Korea (1948-1960). Authoritarian anti-communist leader backed by the U.S. during and after the Korean War.", category: "Asian Leaders" },
    { name: "Rosenberg, Julius and Ethel", desc: "American couple convicted and executed in 1953 for conspiracy to commit espionage by passing nuclear secrets to the Soviet Union. First U.S. civilians executed for espionage in peacetime.", category: "Espionage" },
    { name: "Rusk, Dean", desc: "U.S. Secretary of State (1961-1969) under Kennedy and Johnson. Served during the Cuban Missile Crisis and consistently defended U.S. involvement in Vietnam.", category: "U.S. Leaders" },
    { name: "Sadat, Anwar al-", desc: "President of Egypt (1970-1981). Launched the Yom Kippur War (1973), then made peace with Israel at Camp David (1978). Assassinated in 1981.", category: "Middle Eastern Leaders" },
    { name: "Sakharov, Andrei", desc: "Soviet nuclear physicist who helped develop the hydrogen bomb, then became a leading dissident and human rights advocate. Won Nobel Peace Prize in 1975.", category: "Dissidents" },
    { name: "Shevardnadze, Eduard", desc: "Soviet Foreign Minister under Gorbachev (1985-1990). Helped negotiate arms treaties and the end of the Cold War. Later became president of Georgia.", category: "Soviet Leaders" },
    { name: "Solzhenitsyn, Aleksandr", desc: "Russian author whose works including 'The Gulag Archipelago' exposed the Soviet labor camp system. Won Nobel Prize for Literature (1970). Expelled from the USSR in 1974.", category: "Dissidents" },
    { name: "Somoza Debayle, Anastasio", desc: "Nicaraguan dictator (1967-1979) from the Somoza dynasty. His corrupt, U.S.-backed regime was overthrown by the Sandinista revolution.", category: "Latin American Leaders" },
    { name: "Stalin, Josef", desc: "Soviet dictator (1924-1953). Established Soviet control over Eastern Europe after WWII, blockaded Berlin, and developed the Soviet atomic bomb. His death in 1953 began the process of de-Stalinization.", category: "Soviet Leaders" },
    { name: "Tereshkova, Valentina", desc: "Soviet cosmonaut who became the first woman in space in June 1963, during the Space Race between the U.S. and USSR.", category: "Soviet Leaders" },
    { name: "Tito, Josip Broz", desc: "Leader of Yugoslavia (1945-1980). Broke with Stalin in 1948, pursuing an independent communist path. Co-founded the Non-Aligned Movement.", category: "Eastern Bloc Leaders" },
    { name: "Ulbricht, Walter", desc: "Leader of East Germany (1950-1971). Oversaw construction of the Berlin Wall in 1961 and harsh suppression of the 1953 East Berlin Revolt.", category: "Eastern Bloc Leaders" },
    { name: "Walesa, Lech", desc: "Polish electrician who co-founded the Solidarity trade union movement in 1980. Won Nobel Peace Prize in 1983. Became first democratically elected president of Poland (1990).", category: "Dissidents" },
    { name: "Yeltsin, Boris", desc: "First president of the Russian Federation (1991-1999). Stood on a tank to resist the 1991 Soviet coup attempt. Oversaw the dissolution of the USSR.", category: "Soviet Leaders" },
    { name: "Zhou Enlai", desc: "Premier of the PRC (1949-1976). Skilled diplomat who represented China at the Bandung Conference and helped engineer the Sino-American rapprochement with Kissinger and Nixon.", category: "Asian Leaders" },
    { name: "Georgiou, Costas", desc: "British mercenary (Colonel Callan) who fought in the Angolan Civil War. Captured and executed by the MPLA government in 1976.", category: "Military" },
    { name: "Kosygin, Aleksei", desc: "Soviet Premier (1964-1980). Shared power with Brezhnev. Attempted reforms and attended the 1967 Glassboro Summit with LBJ.", category: "Soviet Leaders" }
  ],

  // ============================================================
  // KEY TERMS AND EVENTS
  // ============================================================
  terms: [
    { term: "Attack on Vilnius", desc: "January 1991 Soviet military assault on the Lithuanian TV tower in Vilnius, killing 14 civilians during Lithuania's independence movement.", category: "Events" },
    { term: "Austrian neutrality (1955)", desc: "The Austrian State Treaty restored Austrian sovereignty on the condition of permanent neutrality, making Austria a neutral buffer between East and West.", category: "Treaties" },
    { term: "Balkan Pact (1953)", desc: "Alliance between Yugoslavia, Greece, and Turkey aimed at mutual defense, reflecting Yugoslavia's break from the Soviet bloc.", category: "Treaties" },
    { term: "Baltic Way", desc: "August 23, 1989: approximately two million people formed a human chain across Estonia, Latvia, and Lithuania to protest Soviet occupation, spanning about 420 miles.", category: "Events" },
    { term: "Ban the Bomb Movement", desc: "International movement against nuclear weapons, particularly active in the 1950s-60s. The Campaign for Nuclear Disarmament (CND) was a prominent organization.", category: "Movements" },
    { term: "Bandung Conference", desc: "1955 meeting of 29 Asian and African nations in Indonesia promoting Afro-Asian cooperation and opposing colonialism. Helped launch the Non-Aligned Movement.", category: "Conferences" },
    { term: "Basic Treaty (1972)", desc: "Agreement between East and West Germany recognizing each other's sovereignty as part of Willy Brandt's Ostpolitik, normalizing relations between the two German states.", category: "Treaties" },
    { term: "Bay of Pigs Invasion", desc: "Failed CIA-backed invasion of Cuba in April 1961 by Cuban exiles attempting to overthrow Castro. The disaster embarrassed the Kennedy administration.", category: "Events" },
    { term: "Berlin Blockade", desc: "Soviet blockade of West Berlin (June 1948-May 1949). The Western Allies responded with the Berlin Airlift, supplying the city by air for nearly a year.", category: "Events" },
    { term: "Berlin Wall", desc: "Barrier built by East Germany on August 13, 1961 to prevent emigration to the West. Became the premier symbol of the Iron Curtain. Fell on November 9, 1989.", category: "Events" },
    { term: "Bert the Turtle", desc: "Cartoon character from the 1952 U.S. civil defense film 'Duck and Cover,' teaching children to protect themselves in a nuclear attack.", category: "Culture" },
    { term: "Bikini Atoll", desc: "Marshall Islands site of 23 U.S. nuclear tests (1946-1958), including the first hydrogen bomb test (Ivy Mike, 1952) and the Castle Bravo test.", category: "Nuclear" },
    { term: "Bomber gap", desc: "1950s fear that the Soviet Union had more strategic bombers than the U.S. Later proved to be a significant overestimate of Soviet capabilities.", category: "Concepts" },
    { term: "Bretton Woods Conference", desc: "1944 conference establishing the post-WWII international monetary system, creating the IMF and World Bank to promote economic stability.", category: "Conferences" },
    { term: "Brezhnev Doctrine", desc: "Soviet policy asserting the right to intervene in any socialist country threatened by internal or external forces hostile to socialism. Used to justify the 1968 invasion of Czechoslovakia.", category: "Doctrines" },
    { term: "Brussels Defense Pact", desc: "1948 treaty among Western European nations (UK, France, Benelux) for collective defense, a precursor to NATO.", category: "Treaties" },
    { term: "Cambodian-Vietnamese War", desc: "1978-1991 conflict in which Vietnam invaded Cambodia, toppling the Khmer Rouge regime of Pol Pot and installing a pro-Vietnamese government.", category: "Conflicts" },
    { term: "Cambodian Coup (1970)", desc: "General Lon Nol's overthrow of Prince Sihanouk while he was abroad, leading to deeper U.S. involvement and eventually Khmer Rouge takeover.", category: "Events" },
    { term: "Cambridge spy ring", desc: "Group of five British intelligence officers (Philby, Burgess, Maclean, Blunt, Cairncross) who spied for the Soviet Union from the 1930s through the 1950s.", category: "Espionage" },
    { term: "Castle Bravo", desc: "1954 U.S. thermonuclear bomb test at Bikini Atoll that was 2.5 times more powerful than expected, causing widespread radioactive fallout and international outcry.", category: "Nuclear" },
    { term: "CENTO", desc: "Central Treaty Organization (1955-1979): Middle Eastern defense alliance including Turkey, Iran, Pakistan, Iraq (briefly), and the UK, designed to contain Soviet expansion.", category: "Organizations" },
    { term: "Charter 77", desc: "1977 Czechoslovak dissident manifesto criticizing the government for failing to implement human rights commitments. Signatories included Vaclav Havel.", category: "Movements" },
    { term: "Checkpoint Charlie", desc: "Most famous Berlin Wall crossing point between East and West Berlin. Site of a tense 1961 standoff between U.S. and Soviet tanks.", category: "Events" },
    { term: "Chilean coup (1973)", desc: "Military coup overthrowing democratically elected President Salvador Allende, with CIA support. General Pinochet established a military dictatorship.", category: "Events" },
    { term: "Church Committee", desc: "1975 U.S. Senate committee investigating CIA, NSA, and FBI abuses including assassination plots against foreign leaders and domestic surveillance.", category: "Events" },
    { term: "Comecon", desc: "Council for Mutual Economic Assistance (1949-1991): Soviet-led economic organization integrating Eastern Bloc economies, a counterpart to Western European economic cooperation.", category: "Organizations" },
    { term: "Cominform", desc: "Communist Information Bureau (1947-1956): organization coordinating communist parties in Europe. Expelled Yugoslavia in 1948 after Tito's break with Stalin.", category: "Organizations" },
    { term: "Containment policy", desc: "U.S. grand strategy articulated by George Kennan to prevent the spread of Soviet communism through diplomatic, economic, and military means without direct war.", category: "Doctrines" },
    { term: "Cuban Missile Crisis", desc: "October 1962 confrontation when the U.S. discovered Soviet nuclear missiles in Cuba. The 13-day standoff brought the world closest to nuclear war. Resolved by Soviet withdrawal.", category: "Events" },
    { term: "Cuban Revolution", desc: "1953-1959 revolution led by Fidel Castro overthrowing the Batista dictatorship. Cuba became a communist state aligned with the Soviet Union.", category: "Events" },
    { term: "Cultural Revolution", desc: "Mao Zedong's campaign (1966-1976) to reassert communist ideology in China through purges, mass mobilization, and persecution of intellectuals.", category: "Events" },
    { term: "Czech coup (1948)", desc: "Communist takeover of Czechoslovakia in February 1948 when non-communist ministers resigned and Klement Gottwald formed an all-communist government.", category: "Events" },
    { term: "Detente", desc: "Period of relaxed tensions between the superpowers, roughly 1969-1979. Marked by arms control agreements (SALT I, ABM Treaty), trade, and diplomatic engagement.", category: "Concepts" },
    { term: "Dien Bien Phu (1954)", desc: "Decisive French military defeat by Viet Minh forces in Vietnam, ending French colonial rule in Indochina and leading to the Geneva Accords.", category: "Events" },
    { term: "Domino theory", desc: "Cold War belief that if one country fell to communism, neighboring countries would follow like a row of dominoes. Used to justify U.S. intervention in Vietnam.", category: "Concepts" },
    { term: "Downwinders", desc: "People living near nuclear test sites who suffered health consequences from radioactive fallout, particularly near the Nevada Test Site.", category: "Nuclear" },
    { term: "Dr. Strangelove", desc: "1964 Stanley Kubrick satirical film about nuclear war paranoia. Full title: 'Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb.'", category: "Culture" },
    { term: "East Berlin Revolt (1953)", desc: "Worker uprising in East Germany on June 17, 1953, protesting increased work quotas. Suppressed by Soviet tanks and troops.", category: "Events" },
    { term: "Eastern bloc", desc: "Soviet-aligned communist states of Central and Eastern Europe during the Cold War, including Poland, East Germany, Czechoslovakia, Hungary, Romania, and Bulgaria.", category: "Concepts" },
    { term: "East German/Prague Refugee Crisis", desc: "1989 mass exodus of East Germans through Hungary and Czechoslovakia to the West, contributing to the fall of the Berlin Wall.", category: "Events" },
    { term: "Eisenhower Doctrine", desc: "1957 policy pledging U.S. military and economic assistance to Middle Eastern nations threatened by 'international communism.' Applied during the 1958 Lebanon Crisis.", category: "Doctrines" },
    { term: "Eurocommunism", desc: "1970s movement among Western European communist parties (Italy, France, Spain) seeking independence from Moscow and adapting communism to democratic systems.", category: "Concepts" },
    { term: "Euromissile Crisis", desc: "Early 1980s dispute over Soviet SS-20 missiles in Europe and NATO's response deploying Pershing II and cruise missiles, triggering massive peace protests.", category: "Events" },
    { term: "French Strikes of 1947", desc: "Wave of communist-led strikes in France following the expulsion of Communist ministers from the government, part of early Cold War political struggles.", category: "Events" },
    { term: "GATT", desc: "General Agreement on Tariffs and Trade (1947): international trade agreement reducing tariffs and trade barriers, promoting Western economic integration.", category: "Organizations" },
    { term: "Geneva Accords (1954)", desc: "Agreements ending the First Indochina War, dividing Vietnam at the 17th parallel and calling for elections (never held) to reunify the country.", category: "Treaties" },
    { term: "Geneva Summit (1985)", desc: "First meeting between Reagan and Gorbachev, establishing a personal relationship that would lead to significant arms reduction agreements.", category: "Conferences" },
    { term: "Gerboise Bleue", desc: "France's first nuclear test in February 1960 in the Sahara Desert, making France the fourth nuclear power after the U.S., USSR, and UK.", category: "Nuclear" },
    { term: "German reunification", desc: "October 3, 1990 unification of East and West Germany, formalized by the Treaty on the Final Settlement (Two Plus Four Agreement) with the Allied powers.", category: "Events" },
    { term: "Glasnost", desc: "Gorbachev's policy of 'openness' allowing greater freedom of speech and press in the Soviet Union. Combined with perestroika, it contributed to the USSR's dissolution.", category: "Concepts" },
    { term: "Great Leap Forward", desc: "Mao's failed campaign (1958-1962) to rapidly industrialize China through collectivization, resulting in a massive famine killing an estimated 15-55 million people.", category: "Events" },
    { term: "Great Purge", desc: "Stalin's campaign of political repression (1936-1938) involving mass executions, imprisonment, and forced confessions in show trials of alleged enemies of the state.", category: "Events" },
    { term: "Greek Civil War", desc: "1946-1949 conflict between the Greek government (backed by the UK and U.S.) and communist insurgents. The Truman Doctrine was partly a response to this conflict.", category: "Conflicts" },
    { term: "Gulf of Tonkin Incident/Resolution", desc: "1964 alleged attacks on U.S. destroyers in the Gulf of Tonkin led to a congressional resolution giving LBJ broad authority to escalate the Vietnam War.", category: "Events" },
    { term: "Hallstein Doctrine", desc: "West German policy (1955-1969) refusing diplomatic relations with any country (except the USSR) that recognized East Germany.", category: "Doctrines" },
    { term: "Harmel Report", desc: "1967 NATO report advocating a dual approach of military defense and diplomatic detente toward the Eastern bloc.", category: "Doctrines" },
    { term: "Helsinki Accords", desc: "1975 agreement signed by 35 nations recognizing post-WWII European borders and committing to human rights, providing dissidents a framework to challenge communist governments.", category: "Treaties" },
    { term: "Helsinki Watch Committees", desc: "Citizens' groups formed to monitor compliance with Helsinki Accords human rights provisions, becoming important dissident organizations in Eastern Europe.", category: "Movements" },
    { term: "Ho Chi Minh Trail", desc: "Network of paths and roads through Laos and Cambodia used by North Vietnam to supply Viet Cong forces in South Vietnam during the Vietnam War.", category: "Military" },
    { term: "Hungarian Uprising (1956)", desc: "Popular revolt against Soviet-imposed policies. PM Imre Nagy declared neutrality and withdrawal from the Warsaw Pact. Crushed by Soviet military intervention.", category: "Events" },
    { term: "Hydrogen bomb", desc: "Thermonuclear weapon far more powerful than atomic bombs. First tested by the U.S. (1952) and USSR (1953). Led to the concept of Mutually Assured Destruction.", category: "Nuclear" },
    { term: "ICBMs", desc: "Intercontinental Ballistic Missiles capable of delivering nuclear warheads across continents. Developed by both superpowers in the late 1950s, fundamentally changing the nuclear balance.", category: "Nuclear" },
    { term: "INF Treaty", desc: "Intermediate-Range Nuclear Forces Treaty (1987) between Reagan and Gorbachev, eliminating all U.S. and Soviet ground-launched missiles with ranges of 500-5,500 km.", category: "Treaties" },
    { term: "Iran-Contra Scandal", desc: "1980s affair in which the Reagan administration secretly sold arms to Iran and used the proceeds to fund Contra rebels in Nicaragua, violating congressional bans.", category: "Events" },
    { term: "Iranian Crisis (1946)", desc: "One of the first Cold War crises: the Soviet Union delayed withdrawing troops from northern Iran, attempting to establish puppet states in Azerbaijan and Kurdistan.", category: "Events" },
    { term: "Iranian coup (1953)", desc: "CIA/MI6-orchestrated coup (Operation Ajax/Boot) overthrowing PM Mosaddegh and restoring Shah Pahlavi's power after Mosaddegh nationalized Iranian oil.", category: "Events" },
    { term: "Iron Curtain", desc: "Term popularized by Churchill's 1946 Fulton, Missouri speech describing the ideological and physical boundary dividing Europe into Western and Soviet spheres.", category: "Concepts" },
    { term: "Islamic Revolution in Iran", desc: "1979 revolution overthrowing Shah Pahlavi and establishing an Islamic republic under Ayatollah Khomeini, dramatically shifting the Cold War balance in the Middle East.", category: "Events" },
    { term: "Italian Election of 1948", desc: "Critical election where the CIA covertly intervened to help the Christian Democrats defeat the Communist-Socialist alliance, setting a precedent for Cold War political interference.", category: "Events" },
    { term: "KAL Flight 007", desc: "Korean Air Lines passenger jet shot down by the Soviet Union on September 1, 1983 after straying into Soviet airspace, killing all 269 people aboard.", category: "Events" },
    { term: "KGB", desc: "Committee for State Security: the Soviet Union's main security agency responsible for intelligence, counterintelligence, and internal political policing (1954-1991).", category: "Organizations" },
    { term: "Khmer Rouge", desc: "Cambodian communist movement led by Pol Pot that ruled Cambodia (1975-1979), carrying out genocide killing an estimated 1.5-2 million people.", category: "Organizations" },
    { term: "Kitchen Debate", desc: "1959 impromptu debate between VP Nixon and Khrushchev at a U.S. exhibition in Moscow, comparing the merits of capitalism and communism.", category: "Events" },
    { term: "Korean War", desc: "1950-1953 conflict beginning with North Korea's invasion of the South. UN forces (led by U.S.) and Chinese forces fought to a stalemate, ending with an armistice at roughly the 38th parallel.", category: "Conflicts" },
    { term: "Launch on warning", desc: "Nuclear strategy of launching retaliatory missiles upon detecting incoming enemy missiles, before they actually strike, reducing decision-making time.", category: "Nuclear" },
    { term: "Viet Minh", desc: "League for the Independence of Vietnam, founded by Ho Chi Minh in 1941 to fight Japanese and French colonial rule. Defeated France at Dien Bien Phu.", category: "Organizations" },
    { term: "Laotian Civil War", desc: "1959-1975 conflict between the Royal Lao Government and the communist Pathet Lao, intertwined with the Vietnam War. Laos became the most heavily bombed country per capita.", category: "Conflicts" },
    { term: "Lebanon Crisis (1958)", desc: "U.S. military intervention in Lebanon under the Eisenhower Doctrine to support the pro-Western government against internal opposition and regional instability.", category: "Events" },
    { term: "London Poles", desc: "Polish government-in-exile based in London during and after WWII, representing the non-communist Polish political tradition.", category: "Concepts" },
    { term: "Lublin Committee", desc: "Soviet-backed Polish Committee of National Liberation that became the communist provisional government of Poland, installed over the London Poles.", category: "Concepts" },
    { term: "M.A.D.", desc: "Mutually Assured Destruction: Cold War doctrine that nuclear war was prevented because both sides could destroy each other, making a first strike suicidal.", category: "Concepts" },
    { term: "Malta Summit (1989)", desc: "Meeting between George H.W. Bush and Gorbachev in December 1989 declaring the Cold War over. Often considered the symbolic endpoint of the Cold War.", category: "Conferences" },
    { term: "Marshall Plan", desc: "European Recovery Program (1948-1952) providing $13 billion in U.S. economic aid to rebuild Western Europe, counter communism, and create markets for U.S. goods.", category: "Doctrines" },
    { term: "Mathias Rust flight (1987)", desc: "West German teenager who flew a small plane from Finland to Moscow, landing in Red Square, embarrassing Soviet air defenses and leading to military shakeups.", category: "Events" },
    { term: "May 1968 Uprising (France)", desc: "Massive student and worker protests in France that nearly toppled the De Gaulle government, reflecting broader social upheaval during the Cold War era.", category: "Events" },
    { term: "Military industrial complex", desc: "Term coined by President Eisenhower in his 1961 farewell address warning of the growing influence of the defense industry on government policy.", category: "Concepts" },
    { term: "MIRVs", desc: "Multiple Independently-targetable Reentry Vehicles: technology allowing a single missile to carry multiple nuclear warheads aimed at different targets.", category: "Nuclear" },
    { term: "Molotov-Ribbentrop Pact", desc: "1939 Nazi-Soviet non-aggression pact with secret protocols dividing Eastern Europe. Its revelation fueled Baltic independence movements in 1989.", category: "Treaties" },
    { term: "Morgenthau Plan", desc: "Post-WWII proposal to deindustrialize Germany, turning it into an agricultural state. Abandoned in favor of the Marshall Plan and German reconstruction.", category: "Doctrines" },
    { term: "Moscow Summit (1988)", desc: "Reagan-Gorbachev summit where they exchanged ratified INF Treaty documents. Reagan walked through Red Square calling the USSR 'a changed country.'", category: "Conferences" },
    { term: "Moscow Treaty (1970)", desc: "Treaty between West Germany and the Soviet Union renouncing the use of force, a key element of Brandt's Ostpolitik normalizing relations.", category: "Treaties" },
    { term: "Mujahedeen", desc: "Islamic guerrilla fighters who resisted the Soviet invasion of Afghanistan (1979-1989), supported by the U.S., Pakistan, and Saudi Arabia through Operation Cyclone.", category: "Military" },
    { term: "My Lai Massacre", desc: "March 1968 mass killing of unarmed South Vietnamese civilians by U.S. soldiers. Its exposure in 1969 intensified anti-war sentiment in America.", category: "Events" },
    { term: "Viet Cong", desc: "National Front for the Liberation of South Vietnam: communist guerrilla force supported by North Vietnam fighting against the South Vietnamese government and U.S. forces.", category: "Organizations" },
    { term: "NATO", desc: "North Atlantic Treaty Organization (1949): Western military alliance for collective defense. Originally 12 members; expanded throughout the Cold War.", category: "Organizations" },
    { term: "Nedelin Catastrophe", desc: "1960 Soviet rocket disaster killing over 100 people, including Marshal Nedelin, during an ICBM test. Kept secret by the Soviet government for decades.", category: "Events" },
    { term: "Nicaraguan Civil War", desc: "Conflict between the Sandinista government and U.S.-backed Contra rebels in the 1980s. Central to the Iran-Contra scandal.", category: "Conflicts" },
    { term: "Non-Proliferation Treaty", desc: "1968 treaty aimed at preventing the spread of nuclear weapons, promoting disarmament, and allowing peaceful nuclear energy use.", category: "Treaties" },
    { term: "Non-Aligned Movement", desc: "Group of states not formally aligned with either superpower during the Cold War, founded at the 1961 Belgrade Conference by Tito, Nehru, and Nasser.", category: "Organizations" },
    { term: "Novocherkassk Massacre", desc: "1962 Soviet military suppression of worker protests in Novocherkassk over food price increases, killing at least 26 people. Covered up for decades.", category: "Events" },
    { term: "Nuclear Test Ban Treaty (1963)", desc: "Partial Test Ban Treaty signed by the U.S., USSR, and UK, banning nuclear tests in the atmosphere, underwater, and in outer space.", category: "Treaties" },
    { term: "Ogaden War", desc: "1977-1978 conflict between Somalia and Ethiopia over the Ogaden region. The USSR switched support from Somalia to Ethiopia, shifting Cold War alliances in Africa.", category: "Conflicts" },
    { term: "Open Skies proposal", desc: "Eisenhower's 1955 proposal for mutual aerial surveillance between the U.S. and USSR to verify military capabilities, rejected by the Soviets.", category: "Doctrines" },
    { term: "Operation Able Archer", desc: "November 1983 NATO nuclear war simulation exercise that nearly triggered a real Soviet nuclear response due to heightened tensions and paranoia.", category: "Military" },
    { term: "Operation Blue Bat", desc: "1958 U.S. military intervention in Lebanon under the Eisenhower Doctrine during the Lebanon Crisis.", category: "Military" },
    { term: "Operation Chrome Dome", desc: "U.S. Air Force program maintaining nuclear-armed B-52 bombers on continuous airborne alert during the Cold War, discontinued after accidents.", category: "Military" },
    { term: "Operation Condor", desc: "U.S.-backed campaign of political repression and state terror by South American military dictatorships in the 1970s-80s to eliminate leftist opposition.", category: "Military" },
    { term: "Operation Mongoose", desc: "1961-1962 CIA covert program of sabotage, propaganda, and assassination attempts aimed at overthrowing Fidel Castro's government in Cuba.", category: "Military" },
    { term: "Operation PBSuccess", desc: "1954 CIA covert operation that overthrew Guatemalan President Jacobo Arbenz, replacing him with Carlos Castillo Armas.", category: "Military" },
    { term: "Operation Rolling Thunder", desc: "1965-1968 sustained U.S. bombing campaign against North Vietnam, one of the most intense aerial bombardments in history.", category: "Military" },
    { term: "Operation RYAN", desc: "Soviet intelligence operation (1981-1984) monitoring indicators of a potential U.S. nuclear first strike, reflecting deep Soviet paranoia.", category: "Military" },
    { term: "Operation Unthinkable", desc: "1945 British contingency plan for a potential war against the Soviet Union immediately after WWII, deemed impractical and never executed.", category: "Military" },
    { term: "Operation Urgent Fury", desc: "1983 U.S. invasion of Grenada to overthrow a Marxist government and protect American medical students. First major U.S. military action since Vietnam.", category: "Military" },
    { term: "Ostpolitik", desc: "West German foreign policy of 'Eastern policy' under Chancellor Willy Brandt, normalizing relations with East Germany and Eastern Europe through treaties and engagement.", category: "Doctrines" },
    { term: "Palomares incident (1966)", desc: "U.S. B-52 bomber collision over Spain that dropped four hydrogen bombs. Three were recovered on land, one from the Mediterranean Sea.", category: "Nuclear" },
    { term: "Paris Charter (1990)", desc: "Declaration signed by 34 nations proclaiming the end of Cold War divisions in Europe and commitment to democracy, human rights, and economic liberty.", category: "Treaties" },
    { term: "Paris Peace Accords (1973)", desc: "Agreement ending direct U.S. military involvement in Vietnam, negotiated by Kissinger and Le Duc Tho. North Vietnam ultimately conquered the South in 1975.", category: "Treaties" },
    { term: "Pentagon Papers", desc: "1971 leak of classified Department of Defense study revealing government deception about the Vietnam War, published by the New York Times.", category: "Events" },
    { term: "Perestroika", desc: "Gorbachev's policy of economic 'restructuring' allowing limited market reforms and decentralization in the Soviet Union.", category: "Concepts" },
    { term: "Ping pong diplomacy", desc: "1971 exchange of table tennis players between the U.S. and PRC that helped open diplomatic relations, paving the way for Nixon's 1972 visit to China.", category: "Events" },
    { term: "Pope John Paul II visit to Poland (1979)", desc: "The Polish-born Pope's visit energized Catholic resistance to communist rule and helped inspire the Solidarity movement.", category: "Events" },
    { term: "Potsdam Conference", desc: "July-August 1945 meeting of Truman, Stalin, and Churchill/Attlee deciding the postwar order for Germany and Europe.", category: "Conferences" },
    { term: "Poznan Riots (1956)", desc: "Worker protests in Poznan, Poland in June 1956 demanding better conditions and political change, suppressed by the military but leading to political reforms.", category: "Events" },
    { term: "Prague Spring", desc: "1968 period of political liberalization in Czechoslovakia under Alexander Dubcek. Crushed by Warsaw Pact invasion in August 1968.", category: "Events" },
    { term: "PRC/ROC", desc: "People's Republic of China (mainland, communist) vs. Republic of China (Taiwan, nationalist). Both claimed to be the legitimate government of all China.", category: "Concepts" },
    { term: "Project Nutmeg", desc: "1951 U.S. study that selected the Nevada Test Site for continental nuclear weapons testing.", category: "Nuclear" },
    { term: "Radio Free Europe", desc: "U.S.-funded broadcasting service (1950-present) providing uncensored news and information to audiences behind the Iron Curtain.", category: "Organizations" },
    { term: "Realpolitik", desc: "Foreign policy approach based on practical considerations rather than ideology. Applied by Kissinger in pursuing detente and rapprochement with China.", category: "Concepts" },
    { term: "Reykjavik Summit", desc: "1986 Reagan-Gorbachev meeting in Iceland where they nearly agreed to eliminate all nuclear weapons before disagreement over SDI prevented a deal.", category: "Conferences" },
    { term: "SALT I and II", desc: "Strategic Arms Limitation Treaties: SALT I (1972) froze ICBM numbers; SALT II (1979) set warhead limits but was never ratified by the U.S. Senate due to the Soviet invasion of Afghanistan.", category: "Treaties" },
    { term: "Salvadoran Civil War", desc: "1979-1992 conflict between the U.S.-backed government and leftist FMLN guerrillas. Marked by human rights abuses and Cold War proxy dynamics.", category: "Conflicts" },
    { term: "Second Cold War", desc: "Period of renewed superpower tensions (roughly 1979-1985) following detente, triggered by the Soviet invasion of Afghanistan and escalated by Reagan's military buildup.", category: "Concepts" },
    { term: "Sino-Soviet Treaty (1950)", desc: "Treaty of Friendship, Alliance, and Mutual Assistance between the PRC and USSR, establishing a communist alliance that later fractured in the Sino-Soviet split.", category: "Treaties" },
    { term: "School of the Americas", desc: "U.S. military training facility for Latin American soldiers, criticized for training officers who later committed human rights abuses.", category: "Military" },
    { term: "Sino-Soviet Border skirmishes (1969)", desc: "Armed clashes between Chinese and Soviet forces along the Ussuri River, reflecting the deep Sino-Soviet split and raising fears of nuclear war.", category: "Events" },
    { term: "Six-Day War", desc: "1967 Arab-Israeli conflict in which Israel defeated Egypt, Jordan, and Syria, capturing the Sinai, West Bank, Gaza, and Golan Heights. Shifted Cold War alliances.", category: "Conflicts" },
    { term: "Socialism with a Human Face", desc: "Alexander Dubcek's reform program during the Prague Spring, attempting to create a more humane, democratic form of socialism in Czechoslovakia.", category: "Concepts" },
    { term: "Solidarity Movement", desc: "Polish independent trade union led by Lech Walesa (founded 1980). First independent labor union in the Soviet bloc. Key force in ending communist rule in Poland.", category: "Movements" },
    { term: "Soviet Coup attempt (1991)", desc: "August 1991 failed coup by communist hardliners against Gorbachev. Yeltsin's resistance on a tank became iconic. Accelerated the dissolution of the USSR.", category: "Events" },
    { term: "Soviet invasion of Afghanistan (1979)", desc: "Soviet military intervention supporting the communist Afghan government against mujahedeen insurgents. The USSR's 'Vietnam' that lasted until 1989 withdrawal.", category: "Events" },
    { term: "Space Race", desc: "U.S.-Soviet competition for spaceflight supremacy. Key milestones: Sputnik (1957), Gagarin first human in space (1961), Apollo 11 moon landing (1969).", category: "Events" },
    { term: "Speech of Hope", desc: "1946 speech by U.S. Secretary of State James Byrnes in Stuttgart, signaling a shift from punishing Germany to rebuilding it as part of Western Europe.", category: "Events" },
    { term: "Stalinism", desc: "Political system characterized by centralized state control, forced industrialization, collectivization, political purges, and cult of personality under Stalin.", category: "Concepts" },
    { term: "Stasi", desc: "East German Ministry for State Security (Ministerium fur Staatssicherheit). One of the most effective and repressive intelligence services in history, led by Erich Mielke.", category: "Organizations" },
    { term: "Strategic Defense Initiative", desc: "Reagan's 1983 'Star Wars' proposal for a space-based missile defense system. Never fully developed but influenced arms negotiations with the Soviets.", category: "Nuclear" },
    { term: "Suez Crisis", desc: "1956 conflict when Britain, France, and Israel attacked Egypt after Nasser nationalized the Suez Canal. U.S. and Soviet opposition forced their withdrawal, marking the decline of European colonial powers.", category: "Events" },
    { term: "Taiwan Straits Crises", desc: "Two crises (1954-55 and 1958) involving PRC shelling of ROC-held islands, testing U.S. commitment to Taiwan's defense.", category: "Events" },
    { term: "Tbilisi Riots (1956)", desc: "Protests in Tbilisi, Georgia against Khrushchev's de-Stalinization. Soviet troops fired on demonstrators, killing dozens.", category: "Events" },
    { term: "Tet Offensive", desc: "January 1968 massive North Vietnamese/Viet Cong surprise attack during the Tet holiday. A military failure but a political turning point that eroded U.S. public support for the war.", category: "Events" },
    { term: "The Khrushchev Thaw", desc: "Period of relative liberalization in the Soviet Union (1953-1964) after Stalin's death, including Khrushchev's Secret Speech denouncing Stalin's crimes.", category: "Concepts" },
    { term: "The Day After (1983)", desc: "American TV movie depicting the aftermath of nuclear war in Kansas. Watched by over 100 million viewers and reportedly influenced Reagan's views on nuclear weapons.", category: "Culture" },
    { term: "Third World", desc: "Cold War term for nations not aligned with either the Western First World or Communist Second World. Often referred to developing nations in Asia, Africa, and Latin America.", category: "Concepts" },
    { term: "Tiananmen Square Massacre (1989)", desc: "Chinese military suppression of pro-democracy protests in Beijing on June 4, 1989, killing hundreds to thousands of civilians.", category: "Events" },
    { term: "Truman Doctrine", desc: "1947 U.S. policy pledging support for nations resisting communism, initially applied to Greece and Turkey. Marked the beginning of U.S. Cold War containment policy.", category: "Doctrines" },
    { term: "Tsar Bomba", desc: "Largest nuclear weapon ever detonated: Soviet 50-megaton hydrogen bomb tested on October 30, 1961. The explosion was visible 1,000 km away.", category: "Nuclear" },
    { term: "U-2 Incident", desc: "May 1, 1960: Soviet forces shot down an American U-2 spy plane piloted by Francis Gary Powers, derailing a planned summit between Eisenhower and Khrushchev.", category: "Events" },
    { term: "U.S. Invasion of Cambodia (1970)", desc: "Nixon's expansion of the Vietnam War into Cambodia to destroy North Vietnamese sanctuaries, sparking massive anti-war protests and the Kent State shootings.", category: "Events" },
    { term: "Venona project", desc: "U.S./UK signals intelligence program (1943-1980) that decrypted Soviet diplomatic communications, revealing extensive Soviet espionage in the West.", category: "Espionage" },
    { term: "Vietnam War", desc: "1955-1975 conflict between North Vietnam (with Soviet/Chinese support) and South Vietnam (with U.S. support). Ended with North Vietnamese victory and reunification.", category: "Conflicts" },
    { term: "Vietnamization", desc: "Nixon's strategy of gradually transferring combat responsibility from U.S. forces to South Vietnamese forces while withdrawing American troops.", category: "Doctrines" },
    { term: "War Powers Act", desc: "1973 U.S. law restricting the president's power to commit forces without congressional approval, passed in response to the Vietnam War.", category: "Events" },
    { term: "Warsaw Pact", desc: "Soviet-led military alliance (1955-1991) of Eastern Bloc nations, formed in response to West Germany joining NATO. Dissolved on July 1, 1991.", category: "Organizations" },
    { term: "Warsaw Uprising", desc: "1944 Polish resistance uprising against German occupation. The Soviets paused their advance, allowing the Germans to destroy the city and crush the uprising.", category: "Events" },
    { term: "Yalta Conference", desc: "February 1945 meeting of Roosevelt, Churchill, and Stalin planning the postwar order, including division of Germany and Soviet influence in Eastern Europe.", category: "Conferences" },
    { term: "Yom Kippur War", desc: "1973 Arab-Israeli conflict where Egypt and Syria attacked Israel on the Jewish holy day. Led to an oil embargo and U.S.-Soviet tensions, but also to the Camp David Accords.", category: "Conflicts" }
  ],

  // ============================================================
  // COLD WAR CONFRONTATIONS - Study Guides
  // ============================================================
  confrontations: [
    {
      name: "Berlin",
      period: "1948-1989",
      summary: "Berlin was the most visible flashpoint of the Cold War. The city, deep inside Soviet-occupied East Germany, was divided into four occupation zones. The Soviet blockade (1948-49) led to the Berlin Airlift. The construction of the Berlin Wall (1961) sealed the division. Its fall on November 9, 1989, symbolized the end of the Cold War.",
      keyEvents: [
        "1948-49: Berlin Blockade and Airlift",
        "1953: East Berlin Revolt suppressed by Soviet tanks",
        "1958: Khrushchev's ultimatum on Berlin",
        "1961: Berlin Wall constructed (August 13)",
        "1961: Checkpoint Charlie tank standoff",
        "1963: JFK's 'Ich bin ein Berliner' speech",
        "1989: Fall of the Berlin Wall (November 9)"
      ],
      keyFigures: ["Stalin", "Clay, Lucius D.", "Reuter, Ernst", "Khrushchev", "Ulbricht, Walter", "Kennedy, JFK", "Honecker, Erich", "Gorbachev"]
    },
    {
      name: "Cuba",
      period: "1959-1962",
      summary: "Cuba became a Cold War hotspot after Castro's 1959 revolution aligned the island with the Soviet Union. The failed Bay of Pigs invasion (1961) and the Cuban Missile Crisis (1962) brought the world to the brink of nuclear war. The crisis was resolved when the USSR withdrew missiles in exchange for a U.S. pledge not to invade Cuba and the secret removal of U.S. missiles from Turkey.",
      keyEvents: [
        "1959: Cuban Revolution - Castro overthrows Batista",
        "1960: Cuba nationalizes U.S. properties",
        "1961: Bay of Pigs invasion fails (April)",
        "1961-62: Operation Mongoose",
        "1962: Soviet missiles discovered in Cuba (October 14)",
        "1962: U.S. naval quarantine of Cuba",
        "1962: Crisis resolved - missiles withdrawn"
      ],
      keyFigures: ["Castro, Fidel", "Khrushchev", "Kennedy, JFK", "McNamara, Robert", "LeMay, Curtis", "Guevara, Che", "Dobrynin, Anatoly"]
    },
    {
      name: "Korean Conflict",
      period: "1950-1953",
      summary: "The Korean War began when North Korea invaded South Korea on June 25, 1950. A UN coalition led by the U.S. intervened, pushing North Korean forces back until Chinese intervention reversed the tide. The war ended in a 1953 armistice near the original 38th parallel boundary, but no peace treaty was ever signed.",
      keyEvents: [
        "1948: Korea divided at 38th parallel - two governments established",
        "1950: North Korea invades South Korea (June 25)",
        "1950: UN forces land at Inchon (September)",
        "1950: Chinese forces enter the war (October)",
        "1951: UN forces retake Seoul; stalemate begins",
        "1953: Armistice signed at Panmunjom (July 27)"
      ],
      keyFigures: ["Kim Il Sung", "Rhee, Syngman", "Truman, Harry", "MacArthur, Douglas", "Mao Zedong", "Stalin"]
    },
    {
      name: "Hungarian Revolution",
      period: "1956",
      summary: "In October 1956, Hungarian students and workers revolted against Soviet-imposed communism. PM Imre Nagy announced Hungary's withdrawal from the Warsaw Pact and declared neutrality. On November 4, Soviet tanks rolled into Budapest, crushing the uprising. Approximately 2,500 Hungarians were killed, and 200,000 fled as refugees. Nagy was arrested and later executed.",
      keyEvents: [
        "October 23: Student demonstrations begin in Budapest",
        "October 24: Soviet tanks first enter Budapest",
        "October 28: Ceasefire; Nagy becomes PM",
        "November 1: Nagy declares neutrality and Warsaw Pact withdrawal",
        "November 4: Massive Soviet military invasion crushes the revolt",
        "1958: Nagy secretly tried and executed"
      ],
      keyFigures: ["Nagy, Imre", "Khrushchev", "Eisenhower"]
    },
    {
      name: "Prague Spring",
      period: "1968",
      summary: "In January 1968, Alexander Dubcek began liberalizing Czechoslovakia with his 'Socialism with a Human Face' program—relaxing censorship, allowing political debate, and decentralizing the economy. On August 20-21, Warsaw Pact forces invaded, ending the reforms. The Brezhnev Doctrine justified the invasion, asserting the Soviet right to intervene in any socialist state.",
      keyEvents: [
        "January 1968: Dubcek becomes First Secretary",
        "April 1968: Action Program of reforms announced",
        "August 20-21: Warsaw Pact invasion",
        "August: Dubcek taken to Moscow under duress",
        "April 1969: Dubcek replaced by Gustav Husak",
        "1969: Jan Palach self-immolation in protest"
      ],
      keyFigures: ["Dubcek, Alexander", "Brezhnev, Leonid", "Husak, Gustav"]
    },
    {
      name: "Vietnam Conflict",
      period: "1955-1975",
      summary: "After France's defeat at Dien Bien Phu, the U.S. assumed the role of defending South Vietnam against communist North Vietnam. U.S. involvement escalated from advisors under Eisenhower and Kennedy to full combat under Johnson. Nixon's Vietnamization strategy and the 1973 Paris Peace Accords led to U.S. withdrawal. Saigon fell in April 1975.",
      keyEvents: [
        "1954: French defeat at Dien Bien Phu; Geneva Accords",
        "1964: Gulf of Tonkin Incident and Resolution",
        "1965: Operation Rolling Thunder begins; U.S. combat troops deployed",
        "1968: Tet Offensive; My Lai Massacre",
        "1970: U.S. invasion of Cambodia",
        "1971: Pentagon Papers published",
        "1973: Paris Peace Accords signed",
        "1975: Fall of Saigon (April 30)"
      ],
      keyFigures: ["Ho Chi Minh", "Ngo Dinh Diem", "Kennedy, JFK", "Johnson, LBJ", "Nixon, Richard", "Kissinger, Henry", "Le Duc Tho", "McNamara, Robert"]
    },
    {
      name: "Soviet Invasion of Afghanistan",
      period: "1979-1989",
      summary: "In December 1979, the Soviet Union invaded Afghanistan to support its communist government against mujahedeen insurgents. The U.S., Pakistan, and Saudi Arabia armed the mujahedeen through Operation Cyclone. The conflict became the Soviet Union's 'Vietnam,' draining resources and morale. Soviet forces withdrew in February 1989.",
      keyEvents: [
        "1978: Communist Saur Revolution in Afghanistan",
        "December 1979: Soviet invasion begins",
        "1980: U.S. boycotts Moscow Olympics",
        "1980s: CIA's Operation Cyclone arms mujahedeen",
        "1986: U.S. provides Stinger missiles to mujahedeen",
        "1988: Geneva Accords for Soviet withdrawal",
        "February 1989: Last Soviet troops leave"
      ],
      keyFigures: ["Brezhnev, Leonid", "Carter, Jimmy", "Reagan, Ronald", "Gorbachev, Mikhail"]
    },
    {
      name: "Suez Crisis",
      period: "1956",
      summary: "In July 1956, Egyptian President Nasser nationalized the Suez Canal. Britain, France, and Israel secretly planned and executed a military intervention in October. Both the U.S. and USSR condemned the attack, forcing a withdrawal. The crisis marked the decline of British and French imperial power and confirmed the U.S. and USSR as the dominant global powers.",
      keyEvents: [
        "July 1956: Nasser nationalizes the Suez Canal",
        "October: Secret Protocol of Sevres (Britain, France, Israel)",
        "October 29: Israeli forces invade the Sinai",
        "October 31: British and French bombing begins",
        "November: UN ceasefire; U.S. and Soviet pressure",
        "December: British and French forces withdraw"
      ],
      keyFigures: ["Nasser, Gamal Abdel", "Eden, Anthony", "Eisenhower"]
    },
    {
      name: "Angolan Civil War",
      period: "1975-2002",
      summary: "After Portuguese decolonization in 1975, Angola descended into civil war between the Soviet/Cuban-backed MPLA, the U.S./South African-backed UNITA and FNLA. Cuba sent tens of thousands of troops. The conflict became one of the largest Cold War proxy wars in Africa.",
      keyEvents: [
        "1975: Portuguese withdraw; three factions vie for power",
        "1975: Cuban troops arrive to support MPLA",
        "1975: South African forces intervene to support UNITA",
        "1976: MPLA gains control of capital Luanda",
        "1988: Battle of Cuito Cuanavale",
        "1988: Tripartite Accord - Cuban/South African withdrawal"
      ],
      keyFigures: ["Neto, Agostinho", "Castro, Fidel", "Georgiou, Costas"]
    }
  ],

  // ============================================================
  // PRACTICE QUIZ QUESTIONS
  // ============================================================
  quizQuestions: {
    partI: [
      { q: "______, first proposed by President Ronald Reagan on March 23, 1983, would require extremely advanced technological systems, yet to be developed, to direct killing beams toward moving Soviet targets.", options: ["Operation Chrome Dome", "The Iron Dome", "The Strategic Defense Initiative", "The Nike-X program"], answer: 2, page: "" },
      { q: "In 1948, the defection of ______ from the Soviet camp struck a severe blow to world Communism as a Stalin-dominated monolith, as Stalin instigated show trials in satellite states.", options: ["China", "Romania", "Yugoslavia", "Albania"], answer: 2, page: "" },
      { q: "Julius and Ethel Rosenberg were the first U.S. civilians to be executed for conspiracy to commit ______ and the first to suffer that penalty during peacetime.", options: ["treason", "sabotage", "espionage", "terrorism"], answer: 2, page: "" },
      { q: "When President Wilhelm Pieck died in 1960, ______ became chairman of the council of state in the German Democratic Republic, crushing all opposition.", options: ["Konrad Adenauer", "Walter Ulbricht", "Helmut Schmidt", "Erich Mielke"], answer: 1, page: "" },
      { q: "During her term as Prime Minister of Israel, ______ pressed for a peace settlement in the Middle East by diplomatic means, meeting with world leaders.", options: ["Tzipi Livni", "Golda Meir", "Suzanne Massey", "Shelly Yachimovich"], answer: 1, page: "" },
      { q: "The first large meeting of nonaligned states took place in Belgrade under ______ sponsorship in 1961.", options: ["Kwame Nkrumah's", "Josip Broz Tito's", "Sukarno's", "Fidel Castro's"], answer: 1, page: "" },
      { q: "On September 26, 1983, weeks after KAL Flight 007 was shot down, ______ was the duty officer for the Oko nuclear early-warning system and is credited with preventing retaliatory nuclear attack.", options: ["Stanislav Petrov", "Wojciech Jaruzelski", "Oleg Gordievsky", "Georgy Zhukov"], answer: 0, page: "" },
      { q: "______ emerged from the CIA-supported military junta in Guatemala as president in 1954, removing communist influence and breaking labor unions.", options: ["Jacobo Arbenz", "Anastasio Somoza Debayle", "Carlos Castillo Armas", "Augusto Pinochet"], answer: 2, page: "" },
      { q: "______ joined a group of army officers that overthrew the Guatemalan dictator Jorge Ubico in 1944 and became president in 1951, supported by left-wing parties.", options: ["Juan Peron", "Jacobo Arbenz", "Juan Jose Arevalo", "Daniel Ortega"], answer: 1, page: "" },
      { q: "Dean Rusk was the U.S. secretary of state during both the ______ administrations, consistently defending U.S. participation in the Vietnam War.", options: ["Truman and Eisenhower", "Nixon and Ford", "Eisenhower and Nixon", "Kennedy and Johnson"], answer: 3, page: "" },
      { q: "The ______ was signed in 1955, creating a mutual defense pact among the Soviet Union and its Eastern European satellite states.", options: ["Brussels Defense Pact", "Warsaw Pact", "NATO Charter", "Cominform Agreement"], answer: 1, page: "" },
      { q: "George Kennan articulated the containment policy in his famous ______, sent from Moscow in February 1946.", options: ["X Article", "Long Telegram", "Novikov Telegram", "Marshall Memo"], answer: 1, page: "" },
      { q: "The ______ of 1947 pledged U.S. support for Greece and Turkey against communist insurgencies, marking the formal beginning of containment.", options: ["Marshall Plan", "Eisenhower Doctrine", "Truman Doctrine", "Baruch Plan"], answer: 2, page: "" },
      { q: "In his 1961 farewell address, President Eisenhower warned Americans about the growing influence of the ______.", options: ["Eastern bloc", "military industrial complex", "nuclear arms race", "space race"], answer: 1, page: "" },
      { q: "The ______ was a series of CIA-backed covert operations by South American military dictatorships to eliminate leftist opposition across borders.", options: ["Operation PBSuccess", "Operation Mongoose", "School of the Americas", "Operation Condor"], answer: 3, page: "" },
      { q: "Klaus Fuchs was a ______ physicist who passed atomic bomb secrets to the Soviet Union during the Manhattan Project.", options: ["American", "Canadian", "German-born British", "French"], answer: 2, page: "" },
      { q: "The 1955 ______ Conference in Indonesia brought together 29 Asian and African nations to promote cooperation and oppose colonialism.", options: ["Geneva", "Belgrade", "Bandung", "Colombo"], answer: 2, page: "" },
      { q: "Willy Brandt's policy of ______ sought to normalize West German relations with East Germany and Eastern Europe.", options: ["Realpolitik", "Hallstein Doctrine", "Ostpolitik", "Detente"], answer: 2, page: "" },
      { q: "The ______ in 1975 committed 35 nations to respecting post-WWII borders and human rights, giving dissidents a framework to challenge communist governments.", options: ["Paris Charter", "Geneva Accords", "Helsinki Accords", "INF Treaty"], answer: 2, page: "" },
      { q: "In August 1989, approximately two million people formed a human chain across Estonia, Latvia, and Lithuania in what became known as the ______.", options: ["Velvet Revolution", "Baltic Way", "Singing Revolution", "Prague Spring"], answer: 1, page: "" },
      { q: "The CIA's covert intervention in the ______ of 1948 helped the Christian Democrats defeat the Communist-Socialist alliance, setting a precedent for Cold War political interference.", options: ["French elections", "Italian election", "Greek referendum", "German election"], answer: 1, page: "" },
      { q: "The ______ was founded in 1949 as a Soviet-led economic organization to integrate Eastern Bloc economies.", options: ["Cominform", "Comecon", "Warsaw Pact", "CENTO"], answer: 1, page: "" },
      { q: "______ was a West German teenager who embarrassed Soviet air defenses in 1987 by flying a small plane from Finland and landing in Red Square.", options: ["Klaus Fuchs", "Mathias Rust", "Rudolf Hess", "Kim Philby"], answer: 1, page: "" },
      { q: "The ______ was a 1962 Soviet military suppression of worker protests over food price increases that was covered up for decades.", options: ["Poznan Riots", "Tbilisi Riots", "Novocherkassk Massacre", "East Berlin Revolt"], answer: 2, page: "" },
      { q: "The ______ was a citizens' manifesto signed by Czechoslovak dissidents including Vaclav Havel in 1977, criticizing the government's human rights record.", options: ["Prague Spring", "Solidarity Charter", "Charter 77", "Helsinki Watch"], answer: 2, page: "" },
      { q: "President Nasser's nationalization of the ______ in 1956 triggered a crisis involving British, French, and Israeli military intervention.", options: ["Aswan Dam", "Suez Canal", "Strait of Hormuz", "Red Sea ports"], answer: 1, page: "" },
      { q: "The largest nuclear weapon ever detonated was the Soviet ______, a 50-megaton hydrogen bomb tested in October 1961.", options: ["Castle Bravo", "Ivy Mike", "Tsar Bomba", "Gerboise Bleue"], answer: 2, page: "" },
      { q: "The 1973 ______ restricted the president's power to commit U.S. forces without congressional approval, a response to the Vietnam War.", options: ["Gulf of Tonkin Resolution", "War Powers Act", "Pentagon Papers", "Paris Peace Accords"], answer: 1, page: "" },
      { q: "______ was the Soviet Ambassador to the U.S. for 24 years and served as a key back-channel communicator during the Cuban Missile Crisis.", options: ["Andrei Gromyko", "Anatoly Dobrynin", "Vyacheslav Molotov", "Eduard Shevardnadze"], answer: 1, page: "" },
      { q: "The ______ was a U.S.-funded broadcasting service that provided uncensored news to audiences behind the Iron Curtain.", options: ["Voice of America", "Radio Free Europe", "BBC World Service", "Radio Liberty"], answer: 1, page: "" }
    ],

    partII: [
      { q: "In Nuclear Folly, Plokhy describes how the discovery of Soviet missiles in Cuba in October 1962 strengthened Kennedy's advocacy of a(n) ______.", options: ["complete blockade of all war-related materials", "airstrike that would take out both Castro and any missiles", "unannounced strike on the Soviet missile sites", "joint naval and air bombardment of Cuba"], answer: 0, page: "pg. 147" },
      { q: "According to Nuclear Folly, Khrushchev asked General Aleksei Dementiev about keeping the deployment of rockets in Cuba secret. The General replied ______.", options: ["No. That is impossible.", "Of course, secrets are our business", "Yes, with much hard work and more luck.", "Only with complete cooperation from Castro."], answer: 0, page: "pg. 72" },
      { q: "In Nuclear Folly, on October 16th, as discussions progressed, Kennedy had four military options in mind. Robert Kennedy reminded him of a fifth option: ______.", options: ["removing NATO missiles", "accepting the new situation", "going to the United Nations", "the invasion of Cuba"], answer: 2, page: "pg. 166" },
      { q: "According to Plokhy, the 37 year-old Colonel ______ was sent to Cuba to protect the missile installations aboard the Victory and would become the last Soviet Minister of Defense.", options: ["Mikhail Tokarenko", "Ivan Pismenny", "Ivan Sidorov", "Dmitrii Yazov"], answer: 3, page: "pg. 91" },
      { q: "In Nuclear Folly, Khrushchev's first reaction to the U.S.'s ______ was 'That's it. Lenin's work has been destroyed,' and the mood in the Kremlin was close to panic.", options: ["U-2 pilot being shot down over Cuba", "discovery of missiles in Cuba", "refusal to remove missiles in Turkey", "intercepted plans for a Cuban invasion"], answer: 1, page: "pg. 178" },
      { q: "According to Plokhy, Herve Alphand, the French Ambassador, was shown Khrushchev's letter of October 26th to Kennedy and remarked that it 'showed ______.'", options: ["signs of a power struggle", "symptoms of hysteria", "calm and cool logic", "a shocking lack of understanding"], answer: 1, page: "pg. 300" },
      { q: "In Nuclear Folly, on October 22, 1962, Khrushchev summoned the Presidium to discuss 'positions toward further steps in regard to Cuba and ______.'", options: ["Turkey", "Italy", "Latin America", "Berlin"], answer: 0, page: "pg. 165" },
      { q: "According to Plokhy, on May 4, 1961, Andrei Gromyko told Llewellyn Thompson that the 'Cuban crisis' had shown the need to build bridges. Khrushchev proposed a summit in ______, June 3, 1961.", options: ["Vienna", "New York", "Warsaw", "Potsdam"], answer: 0, page: "pg. 46" },
      { q: "In Nuclear Folly, in June 1962, ______ came to the attention of the Communist Party Presidium for his role in suppressing the revolt in Novocherkassk.", options: ["Anatoly Gribkov", "Leonid Garbuz", "Issa Pliev", "Igor Statsenko"], answer: 2, page: "pg. 78" },
      { q: "According to Plokhy, Kennedy tried to use ______ to pass a message to Castro, telling the Algerian leader he was prepared to make peace with the 'national communist' regime.", options: ["Kwame Nkrumah", "Patrice Lumumba", "Julius Nyerere", "Ahmed Ben Bella"], answer: 3, page: "pg. 309" },
      { q: "In Nuclear Folly, the U.S. military argued for an air strike to destroy Soviet missiles in Cuba, but Kennedy ordered a naval '______' on October 22nd.", options: ["embargo", "isolation", "siege", "quarantine"], answer: 3, page: "pg. 217" },
      { q: "According to Plokhy, the statement by Winston Churchill in Fulton, Missouri, 'There never was a war in history easier to prevent by timely action,' referred to ______.", options: ["the Cold War", "World War II", "the Korean War", "the Greek Civil War"], answer: 1, page: "pg. 85" },
      { q: "In Nuclear Folly, NSC-68 states that the only alternative to eliminating atomic weapons would be to ______.", options: ["increase the stockpile as quickly as possible", "strike a surprise blow on the USSR before they gain superiority", "develop bases throughout the world to avoid a centralized target", "create atomic programs in NATO countries for future allies"], answer: 2, page: "pg. 133" },
      { q: "According to Plokhy, the 1964 'Gulf of Tonkin' Resolution gave the president the ability to assist any member of the ______ requesting assistance in defense.", options: ["SEATO", "NATO", "CENTO", "GATT"], answer: 0, page: "pg. 359" },
      { q: "In Nuclear Folly, Plokhy describes how the 'Letter of Invitation' from Czechoslovak Communists in 1968 was used to justify the ______ of Czechoslovakia.", options: ["economic sanctions on", "diplomatic isolation of", "Warsaw Pact invasion of", "partition of"], answer: 2, page: "" }
    ],

    partIII: [
      { q: "The Economic Recovery Plan was signed on April 3, 1948, after being proposed by ______ on June 5, 1947. It would provide over $13 billion in aid to Europe.", options: ["Harry Truman", "George Marshall", "Dean Acheson", "George Kennan"], answer: 1, page: "pg. 85" },
      { q: "The USSR countered the Marshall Plan with ______ in 1949, to aid Communist countries that it forbade from taking Marshall funds.", options: ["the Warsaw Pact", "Cominform", "Comecon", "CENTO"], answer: 2, page: "" },
      { q: "On December 30, 1947, Romania's King Michael I was forced to abdicate and the Communist Party merged with other leftist groups under ______ control.", options: ["Soviet military", "Comecon", "one-party communist", "democratic coalition"], answer: 2, page: "" },
      { q: "The GDR was founded in October '49 in reaction to the creation of the FRG, but was not recognized in the West. After Stalin's death in March '53, East Germans rioted against ______'s harsh rule.", options: ["Honecker", "Ulbricht", "Pieck", "Mielke"], answer: 1, page: "" },
      { q: "NATO was founded in April '49 with mainly Western European members. When West Germany was added in May '55, the Communist countries immediately responded by forming the ______.", options: ["Comecon", "Cominform", "Warsaw Pact", "Eastern Bloc Alliance"], answer: 2, page: "" },
      { q: "Austria would have its post-war occupation by U.S. and USSR troops ended in October '55 when it declared ______.", options: ["alignment with NATO", "neutrality", "Warsaw Pact membership", "alliance with Switzerland"], answer: 1, page: "" },
      { q: "Secretary of State Dean Acheson gave a speech in January 1950 that did not include Korea as part of the U.S. 'defensive perimeter' along the Pacific. This document was known as ______.", options: ["NSC-68", "the Long Telegram", "the Acheson Line speech", "the Truman Doctrine"], answer: 0, page: "pg. 111" },
      { q: "The stalemate in the Korean War that was established by mid-1951 drained both sides. ______ sought complete victory over the North to unify his control of Korea.", options: ["Kim Il Sung", "Syngman Rhee", "Douglas MacArthur", "Mao Zedong"], answer: 1, page: "" },
      { q: "The Soviet Union successfully tested their first atomic bomb in August ______, helping them gain parity with the U.S.", options: ["1945", "1947", "1949", "1951"], answer: 2, page: "" },
      { q: "The Berlin Blockade helped lead to the founding of ______ in April 1949, which would require further military commitments from the West.", options: ["the United Nations", "NATO", "the Warsaw Pact", "Comecon"], answer: 1, page: "" },
      { q: "After the USSR boycotted the UNSC to protest the PRC not being admitted to the UN, the resolution to aid South Korea passed because the Soviets ______.", options: ["had already agreed to it", "could not exercise their veto", "were forced by international law", "abstained from the vote"], answer: 1, page: "" },
      { q: "The U.S. was in the process of demilitarizing after WWII and was seeking to pull back from several bases and reduce spending when the ______ helped reverse this trend.", options: ["Korean War", "Berlin Blockade", "Suez Crisis", "Hungarian Uprising"], answer: 1, page: "" },
      { q: "Mao Zedong claimed victory over the KMT forces and founded the PRC in October ______.", options: ["1945", "1947", "1949", "1951"], answer: 2, page: "" },
      { q: "The DPRK was founded with ______ as its leader in September 1948.", options: ["Mao Zedong", "Kim Il Sung", "Ho Chi Minh", "Zhou Enlai"], answer: 1, page: "" },
      { q: "In April 1948, Italy elected a ______ government over the Communist-led Popular Front, helped by the Catholic church and the CIA's efforts.", options: ["Social Democrat", "Liberal", "Christian Democrat", "Monarchist"], answer: 2, page: "" }
    ]
  },

  // ============================================================
  // TIMELINE EVENTS (for chronological ordering drill)
  // ============================================================
  timeline: [
    { year: 1945, event: "Yalta Conference", detail: "Roosevelt, Churchill, and Stalin plan the postwar order" },
    { year: 1945, event: "Potsdam Conference", detail: "Truman, Stalin, and Churchill/Attlee decide postwar Germany" },
    { year: 1946, event: "Iron Curtain Speech", detail: "Churchill warns of Soviet expansion at Fulton, Missouri" },
    { year: 1946, event: "Long Telegram", detail: "George Kennan articulates containment policy" },
    { year: 1947, event: "Truman Doctrine", detail: "U.S. pledges support for Greece and Turkey against communism" },
    { year: 1947, event: "Marshall Plan proposed", detail: "George Marshall proposes European Recovery Program" },
    { year: 1948, event: "Czech Coup", detail: "Communists seize power in Czechoslovakia" },
    { year: 1948, event: "Berlin Blockade begins", detail: "Soviets block ground access to West Berlin; Airlift responds" },
    { year: 1949, event: "NATO founded", detail: "North Atlantic Treaty Organization established" },
    { year: 1949, event: "Soviet atomic bomb", detail: "USSR successfully tests its first nuclear weapon" },
    { year: 1949, event: "PRC established", detail: "Mao Zedong proclaims the People's Republic of China" },
    { year: 1950, event: "Korean War begins", detail: "North Korea invades South Korea on June 25" },
    { year: 1950, event: "NSC-68", detail: "U.S. policy document calling for massive military buildup" },
    { year: 1953, event: "Stalin dies", detail: "Death of Josef Stalin on March 5, beginning de-Stalinization" },
    { year: 1953, event: "Korean War armistice", detail: "Fighting ends with armistice near the 38th parallel" },
    { year: 1953, event: "East Berlin Revolt", detail: "Workers uprising crushed by Soviet tanks" },
    { year: 1953, event: "Iranian coup", detail: "CIA/MI6 overthrow PM Mosaddegh, restore the Shah" },
    { year: 1954, event: "Dien Bien Phu", detail: "French defeated by Viet Minh in Vietnam" },
    { year: 1954, event: "Geneva Accords", detail: "Vietnam divided at 17th parallel" },
    { year: 1954, event: "Operation PBSuccess", detail: "CIA-backed coup overthrows Arbenz in Guatemala" },
    { year: 1955, event: "Warsaw Pact formed", detail: "Soviet military alliance created in response to West Germany joining NATO" },
    { year: 1955, event: "Bandung Conference", detail: "Asian-African nations promote non-alignment" },
    { year: 1955, event: "Austrian State Treaty", detail: "Austria gains independence with permanent neutrality" },
    { year: 1956, event: "Khrushchev's Secret Speech", detail: "Denounces Stalin's crimes at the 20th Party Congress" },
    { year: 1956, event: "Hungarian Uprising", detail: "Anti-Soviet revolt crushed by Soviet military intervention" },
    { year: 1956, event: "Suez Crisis", detail: "Britain, France, and Israel attack Egypt over Suez Canal" },
    { year: 1957, event: "Sputnik launched", detail: "USSR launches first artificial satellite, starting Space Race" },
    { year: 1958, event: "Lebanon Crisis", detail: "U.S. intervenes under Eisenhower Doctrine" },
    { year: 1959, event: "Cuban Revolution", detail: "Castro overthrows Batista" },
    { year: 1959, event: "Kitchen Debate", detail: "Nixon and Khrushchev debate capitalism vs. communism" },
    { year: 1960, event: "U-2 Incident", detail: "Soviet forces shoot down U.S. spy plane" },
    { year: 1961, event: "Bay of Pigs", detail: "Failed CIA-backed invasion of Cuba" },
    { year: 1961, event: "Berlin Wall built", detail: "East Germany constructs barrier on August 13" },
    { year: 1962, event: "Cuban Missile Crisis", detail: "13-day nuclear standoff; closest to nuclear war" },
    { year: 1963, event: "Nuclear Test Ban Treaty", detail: "U.S., UK, USSR ban atmospheric nuclear tests" },
    { year: 1963, event: "JFK assassinated", detail: "Kennedy killed in Dallas on November 22" },
    { year: 1964, event: "Gulf of Tonkin Resolution", detail: "Congress authorizes military action in Vietnam" },
    { year: 1965, event: "U.S. combat troops to Vietnam", detail: "First U.S. combat troops deployed to Vietnam" },
    { year: 1968, event: "Tet Offensive", detail: "Major North Vietnamese/Viet Cong surprise attack" },
    { year: 1968, event: "Prague Spring crushed", detail: "Warsaw Pact invades Czechoslovakia" },
    { year: 1969, event: "Moon landing", detail: "Apollo 11; first humans on the Moon" },
    { year: 1969, event: "Sino-Soviet border clashes", detail: "Armed conflict along the Ussuri River" },
    { year: 1971, event: "Ping pong diplomacy", detail: "U.S.-China relations begin to thaw" },
    { year: 1972, event: "Nixon visits China", detail: "Historic rapprochement with the PRC" },
    { year: 1972, event: "SALT I signed", detail: "First Strategic Arms Limitation Treaty" },
    { year: 1973, event: "Paris Peace Accords", detail: "U.S. withdraws from Vietnam" },
    { year: 1973, event: "Chilean coup", detail: "Pinochet overthrows Allende with CIA support" },
    { year: 1973, event: "Yom Kippur War", detail: "Egypt and Syria attack Israel" },
    { year: 1975, event: "Fall of Saigon", detail: "North Vietnam conquers the South" },
    { year: 1975, event: "Helsinki Accords", detail: "35 nations sign human rights and borders agreement" },
    { year: 1978, event: "Camp David Accords", detail: "Egypt-Israel peace agreement" },
    { year: 1979, event: "Iranian Revolution", detail: "Shah overthrown; Islamic Republic established" },
    { year: 1979, event: "Soviet invasion of Afghanistan", detail: "USSR invades to support communist government" },
    { year: 1979, event: "SALT II signed", detail: "Second arms limitation treaty (never ratified)" },
    { year: 1980, event: "Solidarity founded", detail: "Polish independent trade union movement begins" },
    { year: 1981, event: "Polish martial law", detail: "Jaruzelski declares martial law to crush Solidarity" },
    { year: 1983, event: "KAL Flight 007", detail: "Soviets shoot down Korean passenger jet" },
    { year: 1983, event: "Able Archer 83", detail: "NATO exercise nearly triggers Soviet nuclear response" },
    { year: 1983, event: "SDI announced", detail: "Reagan proposes 'Star Wars' missile defense" },
    { year: 1985, event: "Gorbachev becomes leader", detail: "Begins glasnost and perestroika reforms" },
    { year: 1986, event: "Reykjavik Summit", detail: "Reagan and Gorbachev nearly agree to eliminate nukes" },
    { year: 1987, event: "INF Treaty signed", detail: "Eliminates intermediate-range nuclear missiles" },
    { year: 1989, event: "Tiananmen Square", detail: "Chinese military crushes pro-democracy protests" },
    { year: 1989, event: "Berlin Wall falls", detail: "The Wall opens on November 9" },
    { year: 1989, event: "Malta Summit", detail: "Bush and Gorbachev declare the Cold War over" },
    { year: 1990, event: "German reunification", detail: "East and West Germany unite on October 3" },
    { year: 1991, event: "Soviet coup attempt", detail: "Hardliners fail to overthrow Gorbachev" },
    { year: 1991, event: "USSR dissolved", detail: "Soviet Union officially ceases to exist on December 25" }
  ],

  // ============================================================
  // ESSAY PROMPTS
  // ============================================================
  essayPrompts: [
    {
      prompt: "The exact beginning of the Cold War is not historically agreed on, but by 1947 the countries of Europe were fully embroiled in what the world was beginning to recognize as a struggle for their political and economic futures. Describe the major political, economic, and social developments in Europe from 1947-1955 that set the stage for the future of the Cold War.",
      keyPoints: [
        "Churchill's Iron Curtain speech (1946) and growing awareness of Soviet expansion",
        "Truman Doctrine (1947) - U.S. commitment to containing communism in Greece and Turkey",
        "Marshall Plan (1948) - Economic recovery of Western Europe, Soviet refusal to participate",
        "Communist takeovers: Czech coup (1948), Romanian forced abdication, Polish and Hungarian communist governments",
        "Berlin Blockade and Airlift (1948-49)",
        "NATO formation (1949)",
        "Soviet atomic bomb (1949)",
        "Korean War impact on European defense (1950-53)",
        "Stalin's death (1953) and de-Stalinization",
        "East Berlin Revolt (1953)",
        "West Germany joins NATO (1955)",
        "Warsaw Pact formation (1955)",
        "Austrian State Treaty (1955)"
      ]
    },
    {
      prompt: "Analyze how the Cuban Missile Crisis of October 1962 represented both the most dangerous moment of the Cold War and a turning point toward diplomatic engagement between the superpowers.",
      keyPoints: [
        "Background: Bay of Pigs, Operation Mongoose, Soviet missile deployment decision",
        "Discovery of missiles on October 14, 1962",
        "Kennedy's options: air strike, invasion, blockade/quarantine, diplomacy",
        "ExComm deliberations and decision for naval quarantine",
        "Khrushchev's letters and back-channel communications through Dobrynin",
        "Role of Castro - willing to accept nuclear war",
        "Resolution: Soviet missile withdrawal, U.S. pledge not to invade Cuba, secret removal of Jupiter missiles from Turkey",
        "Aftermath: Hot Line established, Nuclear Test Ban Treaty (1963)",
        "Lessons learned by both sides about the dangers of nuclear brinkmanship",
        "Shift toward detente and arms control"
      ]
    },
    {
      prompt: "Evaluate the role of proxy wars in the Global Cold War. How did the superpowers use conflicts in the Third World to advance their interests without direct confrontation?",
      keyPoints: [
        "Korean War as early proxy conflict",
        "Vietnam War - longest and most costly U.S. proxy involvement",
        "Latin America: Guatemala (1954), Cuba, Chile (1973), Nicaragua, El Salvador",
        "Africa: Angola, Ogaden War, Congo",
        "Middle East: Suez Crisis, Arab-Israeli conflicts",
        "Afghanistan - Soviet 'Vietnam'",
        "Role of CIA and KGB in covert operations",
        "Impact on Third World populations",
        "Non-Aligned Movement as response to superpower competition",
        "How proxy wars extended the Cold War while avoiding direct nuclear confrontation"
      ]
    },
    {
      prompt: "Describe the process by which the Cold War ended between 1985 and 1991. What role did internal Soviet factors, external pressures, and individual leaders play?",
      keyPoints: [
        "Gorbachev's rise to power (1985) and his reform agenda",
        "Glasnost and perestroika - intended to save communism, not end it",
        "Reagan's military buildup and SDI putting pressure on Soviet economy",
        "Arms control: Geneva Summit (1985), Reykjavik (1986), INF Treaty (1987)",
        "Soviet withdrawal from Afghanistan (1989)",
        "Fall of communist governments in Eastern Europe (1989)",
        "Fall of the Berlin Wall (November 9, 1989)",
        "German reunification (1990)",
        "Malta Summit declaring Cold War over (December 1989)",
        "Failed Soviet coup (August 1991)",
        "Dissolution of the USSR (December 25, 1991)"
      ]
    },
    {
      prompt: "Analyze the significance of espionage and intelligence operations during the Cold War. How did spying shape policy decisions and the course of the conflict?",
      keyPoints: [
        "Cambridge Five spy ring - Philby, Burgess, Maclean, Blunt, Cairncross",
        "Klaus Fuchs and the Rosenbergs - accelerating Soviet nuclear program",
        "CIA covert operations: Iran (1953), Guatemala (1954), Cuba, Chile",
        "U-2 spy flights and the 1960 incident",
        "Penkovsky's intelligence during Cuban Missile Crisis",
        "Venona project - decrypting Soviet communications",
        "KGB operations and the Stasi surveillance state",
        "Gordievsky's role in revealing Soviet paranoia during Able Archer",
        "Aldrich Ames - damage to CIA operations",
        "Role of intelligence in both escalating and de-escalating tensions"
      ]
    }
  ],

  // ============================================================
  // NUCLEAR FOLLY BOOK STUDY - Chapter themes
  // ============================================================
  bookStudy: [
    {
      chapter: "Background & Origins",
      theme: "How the Cold War context led to the Cuban Missile Crisis",
      keyTopics: [
        "Soviet-American rivalry after WWII",
        "Castro's revolution and alignment with USSR",
        "Bay of Pigs invasion failure (April 1961)",
        "Operation Mongoose - covert attempts to overthrow Castro",
        "Kennedy-Khrushchev Vienna Summit (June 1961)",
        "Berlin Crisis and the Wall (August 1961)"
      ]
    },
    {
      chapter: "Soviet Decision to Deploy",
      theme: "Why Khrushchev decided to place missiles in Cuba",
      keyTopics: [
        "Soviet strategic inferiority - missile gap favoring the U.S.",
        "Khrushchev's desire to protect Cuba from U.S. invasion",
        "Secret deployment plan - Operation Anadyr",
        "Military logistics of transporting missiles across the Atlantic",
        "General Dementiev's assessment of keeping deployment secret",
        "Role of Issa Pliev as commander of Soviet forces in Cuba"
      ]
    },
    {
      chapter: "Discovery & Crisis",
      theme: "The 13 days of the crisis",
      keyTopics: [
        "U-2 discovery of missiles (October 14, 1962)",
        "ExComm formation and deliberations",
        "Kennedy's options: air strike, invasion, blockade, diplomacy",
        "Robert Kennedy's advice on the fifth option (UN)",
        "Decision for naval quarantine (October 22)",
        "Khrushchev's panic upon learning of discovery"
      ]
    },
    {
      chapter: "Resolution",
      theme: "How the crisis was resolved",
      keyTopics: [
        "Khrushchev's letters to Kennedy",
        "Back-channel through Dobrynin",
        "Role of Alphand and other diplomats",
        "Kennedy's use of Ahmed Ben Bella as intermediary to Castro",
        "Agreement: Soviet withdrawal, U.S. non-invasion pledge, secret Turkey missile removal",
        "Colonel Dmitrii Yazov's role protecting installations"
      ]
    }
  ],

  // ===== WATCH & LISTEN RESOURCES =====
  media: [
    {
      category: "General Cold War Overview",
      description: "Comprehensive overviews covering the full arc of the Cold War from Yalta to Malta",
      resources: [
        {
          title: "Cold War - Part 1",
          source: "OverSimplified",
          type: "video",
          url: "https://youtube.com/watch?v=I79TpDe3t2g",
          embedUrl: "https://www.youtube.com/embed/I79TpDe3t2g",
          duration: "~30 min",
          description: "Animated overview of Cold War origins through the Berlin Crisis. Covers Yalta, Potsdam, containment, Marshall Plan, NATO, and the Berlin Blockade."
        },
        {
          title: "Cold War - Part 2",
          source: "OverSimplified",
          type: "video",
          url: "https://youtube.com/watch?v=OIYy32RuHao",
          embedUrl: "https://www.youtube.com/embed/OIYy32RuHao",
          duration: "~30 min",
          description: "Continues from the Korean War through detente, Afghanistan, and the fall of the Berlin Wall. Covers Cuban Missile Crisis, Vietnam, and Gorbachev."
        },
        {
          title: "The Cold War: Crash Course US History #37",
          source: "CrashCourse",
          type: "video",
          url: "https://youtube.com/watch?v=9C72ISMF_D0",
          embedUrl: "https://www.youtube.com/embed/9C72ISMF_D0",
          duration: "~14 min",
          description: "Fast-paced overview of the Cold War from the U.S. perspective. Covers Truman Doctrine, McCarthyism, Korean War, and the arms race."
        },
        {
          title: "USA vs USSR Fight! Crash Course World History #39",
          source: "CrashCourse",
          type: "video",
          url: "https://youtube.com/watch?v=y9HjvHZfCUI",
          embedUrl: "https://www.youtube.com/embed/y9HjvHZfCUI",
          duration: "~13 min",
          description: "Global perspective on Cold War confrontation. Examines superpower rivalry, proxy wars, and ideological conflict as a worldwide phenomenon."
        }
      ]
    },
    {
      category: "Cold War in Asia",
      description: "Korea, Vietnam, and proxy conflicts across East and Southeast Asia",
      resources: [
        {
          title: "The Cold War in Asia: Crash Course US History #38",
          source: "CrashCourse",
          type: "video",
          url: "https://youtube.com/watch?v=Y2IcmLkuhG0",
          embedUrl: "https://www.youtube.com/embed/Y2IcmLkuhG0",
          duration: "~13 min",
          description: "Covers the Korean War, U.S. involvement in Vietnam, domino theory, and Cold War dynamics in Asia from the Chinese Revolution through the fall of Saigon."
        }
      ]
    },
    {
      category: "Cuban Missile Crisis & Nuclear Folly",
      description: "Deep dives into the Cuban Missile Crisis — connects directly to Part II book study",
      resources: [
        {
          title: "Cuban Missile Crisis - Retro Report",
          source: "PBS LearningMedia",
          type: "external",
          url: "https://www.pbslearningmedia.org/resource/retro-report-cuban-missile-crisis/retro-report-cuban-missile-crisis/",
          duration: "~13 min",
          description: "PBS documentary revisiting the Cuban Missile Crisis with archival footage and expert analysis. Excellent companion to Nuclear Folly chapters."
        },
        {
          title: "Nuclear Folly — Author Lecture by Serhii Plokhy",
          source: "C-SPAN / National Archives",
          type: "external",
          url: "https://www.c-span.org/video/?511078-1/nuclear-folly",
          duration: "~50 min",
          description: "Serhii Plokhy discusses his book Nuclear Folly at a National Archives event. Hear the author explain key arguments and newly declassified sources used in the book."
        }
      ]
    },
    {
      category: "Podcasts",
      description: "Long-form audio for commutes, study sessions, and deeper exploration",
      resources: [
        {
          title: "Cold War Conversations",
          source: "Cold War Conversations",
          type: "external",
          url: "https://www.coldwarconversations.com/",
          duration: "30-60 min episodes",
          description: "NYT-recommended podcast with firsthand accounts from people who lived through the Cold War. Free episodes covering Berlin Wall, Cuban Missile Crisis, espionage, and more."
        },
        {
          title: "Explaining History Podcast",
          source: "Explaining History",
          type: "external",
          url: "https://www.explaininghistory.com/podcast",
          duration: "~25 min episodes",
          description: "Concise, focused history podcast with excellent Cold War episodes. Great for targeted study sessions on specific events and leaders."
        }
      ]
    }
  ]
};
