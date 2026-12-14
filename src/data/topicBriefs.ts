/**
 * 话题创作简报的词汇表。
 *
 * 话题多样性由“抽样”保证，而不是靠“避免用过的话题”：
 * 每批话题从三个正交维度各随机取 N 个互不相同的值，拼成 N 份简报，
 * 再让 LLM 把每份简报写成一个具体场景。这样同一批里场景域、交际目的、
 * 变数都不重复，跨批的差异由组合空间（约 5 万种）自然提供。
 */

export interface TopicBrief {
  /** 场景域：对话发生在哪一种生活场景里。 */
  arena: string;
  /** 交际目的：学习者这次要完成什么。 */
  goal: string;
  /** 变数：让场景具体起来的麻烦、限制或情绪背景。 */
  twist: string;
}

/** 场景域：既有办事类，也有和朋友家人的日常闲聊。 */
export const TOPIC_ARENAS: readonly string[] = [
  // 餐饮与购物
  'a café or coffee shop',
  'a restaurant at dinner time',
  'a supermarket or grocery store',
  'a clothing store fitting room',
  'a street market or farmers market',
  'an online marketplace deal',
  // 交通与出行
  'an airport check-in counter',
  'a train or bus station',
  'a taxi or rideshare ride',
  'a tourist spot or guided tour',
  'a camping or hiking trip',
  // 住宿与邻里
  'a hotel or guesthouse front desk',
  'a rental viewing or landlord meeting',
  'a property management office',
  'a neighbor encounter in the hallway or laundry room',
  'a roommate discussion at home',
  // 公共事务与服务
  'a bank branch',
  'a government or visa service counter',
  'a post office or courier desk',
  'a phone or electronics repair shop',
  'an internet or utility customer hotline',
  'a car repair garage or parking lot',
  'a car insurance claim',
  // 健康与运动
  'a pharmacy',
  'a clinic or hospital reception',
  'a dentist appointment',
  'a gym or fitness class',
  'a hair salon or barber shop',
  'a pet clinic or pet store',
  // 学习与工作
  'a job interview',
  'a workplace meeting or handover',
  'a coworking space or office kitchen',
  'a language class or study group',
  'a school parent-teacher meeting',
  // 文化休闲
  'a library or community center',
  'a museum or gallery visit',
  'a cinema or live show',
  'a hobby club or interest group meetup',
  'a volunteer activity',
  // 朋友、家庭与社交
  'a catch-up with an old friend',
  'a chat with a friend over drinks',
  'a dinner at a friend’s home',
  'a family gathering',
  'a colleague lunch or coffee break',
  'a classmate reunion',
  'a party or celebration',
  'a wedding or anniversary event',
  'a first meeting at a language exchange',
  'a phone or video call with a friend',
  'a group chat planning session',
];

/** 交际目的：正式办事和日常聊天都覆盖。 */
export const COMMUNICATION_GOALS: readonly string[] = [
  // 办事类
  'ask for directions or help finding something',
  'complain about a problem and ask for a fix',
  'negotiate a price, fee or condition',
  'apologize and explain what happened',
  'decline an invitation politely',
  'invite someone to do something',
  'persuade someone to change their mind',
  'clear up a misunderstanding',
  'ask for permission or approval',
  'compare two options before deciding',
  'explain a mistake you made',
  'change or cancel a booking',
  'return, exchange or refund something',
  'answer questions about yourself and your experience',
  'resolve a disagreement without falling out',
  'ask a favor from someone',
  'make a request to a stranger without being rude',
  'follow up on something you asked about before',
  'explain a rule or process to someone else',
  'agree on a compromise',
  // 日常聊天类
  'make plans together for the near future',
  'catch up on each other’s news',
  'share some exciting or surprising news',
  'tell a funny or embarrassing story',
  'recommend something or ask for a recommendation',
  'give honest feedback on something',
  'ask for advice about a personal problem',
  'talk about a movie, book or show you both know',
  'plan a day out or short trip',
  'decide how to split a bill or share costs',
  'borrow or lend something',
  'introduce yourself to a new group',
  'vent about work or a stressful day',
  'celebrate someone’s good news',
  'find out what someone has been up to lately',
  'set a boundary with someone close to you',
  'show concern and comfort someone',
  'make small talk with someone new',
  'end a conversation politely',
  'swap opinions about something you both care about',
];

/** 变数：麻烦、限制或情绪背景，让同一场景域每次都不一样。 */
export const COMPLICATIONS: readonly string[] = [
  'you are running late',
  'your budget is tighter than expected',
  'a document or piece of information is missing',
  'the other person is skeptical or in a bad mood',
  'one detail is not what you expected',
  'two options conflict with each other',
  'a policy does not allow what you want',
  'something got damaged or lost',
  'your schedules clash',
  'someone forgot something important',
  'the weather changes your plan',
  'a system error or double booking appears',
  'you are new and do not know the local norms',
  'you have to say no to someone you like',
  'the conversation reminds you of an old story',
  'you are excited and keep getting off topic',
  'you are tired or distracted',
  'the other person misunderstands you',
  'you disagree but want to stay friendly',
  'you need to decide quickly',
  'you are keeping a small secret',
  'a third person’s opinion matters',
  'you want to leave early without being rude',
  'something unexpectedly goes your way',
  'you run into someone you have not seen for years',
  'you have to be careful not to hurt someone’s feelings',
  'the place is much busier or noisier than usual',
  'you are helping someone else, not yourself',
  'you have mixed feelings about the decision',
  'you promised someone you would do something else',
];

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapWith]] = [copy[swapWith], copy[index]];
  }
  return copy;
}

/** 抽 count 份简报：每份的场景域、交际目的和变数在批内互不重复。 */
export function pickTopicBriefs(count: number): TopicBrief[] {
  const size = Math.min(
    count,
    TOPIC_ARENAS.length,
    COMMUNICATION_GOALS.length,
    COMPLICATIONS.length,
  );
  const arenas = shuffle(TOPIC_ARENAS);
  const goals = shuffle(COMMUNICATION_GOALS);
  const twists = shuffle(COMPLICATIONS);

  return Array.from({ length: size }, (_, index) => ({
    arena: arenas[index],
    goal: goals[index],
    twist: twists[index],
  }));
}
