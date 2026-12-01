/**
 * Default content for the staff recruiting landing page (/staff-landing),
 * carried over from the old Breakdance page at
 * pages.campriverbend.com/staff-landing.
 *
 * Used as the public-page fallback when a block has no DB row, and as the
 * editor's starting content. Once an admin saves a block, the DB value wins.
 */

export interface RoleCardRow {
  image: string;
  title: string;
  description: string;
}

export interface FaqTabRow {
  label: string;
  heading: string;
  body: string;
}

const APPLY_URL = "https://riverbend.campintouch.com/ui/forms/application/staff/App";
const IMG = "/images/staff-landing";

export const STAFF_LANDING_DEFAULTS = {
  // ─── Hero ────────────────────────────────────────────
  hero_title: "We're Hiring at Riverbend",
  hero_subtitle:
    "Camp Riverbend is a summer day camp for 3-14 year olds located in Warren, New Jersey",
  hero_cta_label: "Apply Now!",
  hero_cta_href: APPLY_URL,
  hero_bg_url: `${IMG}/hero.jpg`,
  hero_bg_alt: "Camp Riverbend counselors in red staff shirts",

  // ─── Intro ───────────────────────────────────────────
  intro_heading_solid: "Spend your summer",
  intro_heading_outline: "outside!",
  intro_body_html:
    "<p>As a Camp Riverbend counselor, you'll have the opportunity to make a difference in the lives of young campers while gaining valuable skills and experiences. You'll build leadership and teamwork abilities, while also developing a sense of responsibility and independence. We promise you will also have tons of fun and make friends!</p>",
  intro_video_url:
    "https://pages.campriverbend.com/wp-content/uploads/2023/01/Welcome_to_Camp_Riverbend-1.mp4",

  // ─── About ───────────────────────────────────────────
  about_heading: "About Riverbend",
  about_body_html:
    "<p>Our philosophy builds <strong>\"confidence, not competition!\"</strong> We honor each camper's talents and efforts. Camp Riverbend is a place where all our campers can be themselves, explore the world and learn new skills in a fun and supportive environment. We also work hard to give each of our counselors opportunities to grow as both individuals and leaders, while building their resumé in a fun, outdoor environment. Trust us, it's better than an internship.</p>",
  about_video_url: "https://vimeo.com/361309800/592acc6338",

  // ─── Roles ───────────────────────────────────────────
  roles_heading_solid: "Roles at",
  roles_heading_outline: "Riverbend",
  roles_body_html:
    "<p>You will spend your summer at Camp Riverbend working outdoors and doing all kinds of fun camp activities–swimming, boating, crafts, sports, cooking and lots more! At the same time, you'll be developing the skills and experience that will enable you to build your present or future career. And you can make a positive difference in the life of your campers!</p>",
  roles_cta_label: "Apply Now",
  roles_cta_href: APPLY_URL,
  roles_image_url: `${IMG}/roles-intro.png`,
  roles_image_alt: "Counselors leading a group of campers on the field",
  roles_cards: [
    {
      image: `${IMG}/role-group-head-counselors.jpg`,
      title: "Group Head Counselors",
      description:
        "Educators and college students with past camp experience. Group head counselors work with one group of children all summer and help to guide their co-counselor with the help of a division head (aka Camp assistant principals). Group head counselors help out at activities but are not responsible for communicating with families or planning activities.",
    },
    {
      image: `${IMG}/role-group-co-counselors.jpg`,
      title: "Group Co-Counselors",
      description:
        "Rising high school seniors and current college students. Group co-counselors work with one group of children all summer. Group co-counselors assist activity instructors and help with group responsibilities while taking the lead from their group head counselor.",
    },
    {
      image: `${IMG}/role-specialist-counselors.jpg`,
      title: "Specialist Counselors",
      description:
        "Specialist Counselors teach specific skills to campers. Some of our activities are arts & crafts, ceramics, woodworking, baseball, canoeing, cooking, drama, team building and soccer. Some positions (canoeing, archery) also require that the instructor have, or be willing to earn, special certifications. We'll pay the fee to enroll you in a course to earn the required certification and pay you for your time in the course.",
    },
    {
      image: `${IMG}/role-ropes-counselors.jpg`,
      title: "Ropes Counselors",
      description:
        "The Ropes team is made up of a group of interested climbers. There are two ziplines, a three-sided climbing tower, leap of faith, giant swing, vertical obstacle course, and more! We'll pay the course fee and pay you for your time in the course.",
    },
    {
      image: `${IMG}/role-lifeguards.jpg`,
      title: "Lifeguards",
      description:
        "Lifeguards teach small group swimming lessons every morning and rotate lifeguard stations every afternoon. Applicants must have a Lifeguard certification or be willing and able to earn the required certifications before Camp begins. We'll pay the course fee and pay you for your time in the course.",
    },
    {
      image: `${IMG}/role-photo-team.jpg`,
      title: "Photo Team",
      description:
        "Takes photos of campers every day to share with their parents on Riverbend app. Strong interest in photography and experience with DSLR a plus. Active outdoor position.",
    },
  ] as RoleCardRow[],

  // ─── Dates & Logistics ───────────────────────────────
  dates_heading: "Dates & Logistics",
  dates_body_html:
    "<p>Camp Riverbend's 2026 dates are <strong>Monday, June 29 through Friday, August 14</strong>. Camp is closed Friday, July 3.</p>" +
    "<p>Training for counselors takes place the <strong>evenings of June 17 &amp; June 18th,</strong> during the day <strong>June 20 and 21, 2026</strong>. All counselors should be present for both training and the 7-week Camp season.</p>" +
    "<p>There are multiple perfect <strong>attendance bonuses</strong> available for all counselors. These are broken up into chunks of the summer so that if you miss part of the day one week, you can still earn multiple bonuses throughout the summer. (Did we mention this is extra $$ in your pay check?)</p>" +
    "<p>While some counselors drive themselves or carpool with others to and from Camp each day, many counselors come to Camp on a Camp bus as a bus counselor (supervising campers on the bus, taking attendance, etc). Bus counselors receive extra pay for doing these jobs, on top of their regular counselor salary.</p>" +
    "<p>We are unable to provide any lodging for counselors. To those from out-of-state we recommend finding accommodation within about 20 miles of Camp.</p>",
  dates_cta_label: "Apply Now",
  dates_cta_href: APPLY_URL,

  // ─── FAQ ─────────────────────────────────────────────
  faq_heading: "Frequently Asked Questions",
  faq_intro_html:
    '<p>Have a question you can\'t find the answer to here? Call us at <a href="tel:9085802267">908-580-2267</a> or email us at <a href="mailto:info@campriverbend.com">info@campriverbend.com</a>!</p>',
  faq_cta_label: "Have a question?",
  faq_cta_sublabel: "Text a director: 908-721-2598",
  faq_cta_href: "sms:19087212598",
  faq_tabs: [
    {
      label: "Dates",
      heading: "Dates",
      body:
        "<p>Monday, June 29 - Friday, August 45, 2025 (Monday - Fridays only) and we are closed on Friday, July 3.</p>" +
        "<p>Camp Riverbend is a 7 week summer camp (most are 8 weeks, we want our counselors to have time off to enjoy summer)</p>" +
        "<p>Counselor orientation = Wednesday, June 17 (approximately 4:00 - 9:00 pm), Thursday, June 18 (approximately 4:00 - 9:00 pm), Saturday, June 20 (9:00 am - 4:00 pm) and Sunday, June 21 (9:00 am - 12:30 pm)</p>",
    },
    {
      label: "Hours",
      heading: "Hours",
      body:
        "<p><strong>8:30 am to 4:00 pm, Monday - Friday</strong> for all 7 weeks<br>Nights and weekends are completely open for you to do whatever it is you want to do :)</p>" +
        "<p>You even get paid for July 4th even though there is no Camp that day!</p>" +
        "<p>Extra hours may be available before and during the Camp season if you're interested, just let us know. These dates and times do not include courses required for special certifications.</p>" +
        "<p><strong>Staff Orientation &amp; Training</strong><br>Wednesday, June 18 (4:00-9:00 pm)<br>Friday, June 20 (4:00 - 9:00 pm)<br>Saturday, June 21 (9:00 am - 4:00 pm)<br>Sunday, June 22 (9:00 am - 12:30 pm)</p>",
    },
    {
      label: "Availability",
      heading: "Availability",
      body:
        "<p>Not available all season? Just be upfront with us. Even if you are not available to work the whole camp season, you MAY be able to work at Riverbend. Please let us know what days you are not available on your staff application.</p>",
    },
    {
      label: "Pay",
      heading: "Pay",
      body:
        "<p>Staff are paid every two weeks</p>" +
        "<p>You can earn bonuses for good attendance, referring other staff members, and more!</p>" +
        "<p>Your salary at Camp Riverbend will depend on your experience. Rising high school seniors start at $15.25 per hour, college graduates start at $17.90 per hour. Pay for experienced teachers and those with necessary certifications is higher.</p>",
    },
    {
      label: "Tech Policy",
      heading: "Tech Policy",
      body:
        "<p>Staff can use their phones during their break times</p>" +
        "<p>We are a zero tech camp, so campers do not have devices during Camp</p>" +
        "<p>Your contact information is never given out without your express permission, our administrators handle the communication with families so that you can focus on your campers and having fun.</p>",
    },
    {
      label: "Day in the Life",
      heading: "Day in the Life",
      body:
        "<p>Staff arrive (and are paid) starting at 8:30 to “settle in.”<br>Buses of campers start arriving around 9:45.</p>" +
        "<p>We start every morning with a whole Camp assembly at 9:00 for group staff and their campers. Activity, Ropes and Waterfront counselors are at their stations, preparing for their day's lessons.</p>" +
        "<p>There are four morning activity periods, then lunch and club time, then four afternoon activity periods. We end every afternoon with a camp-wide assembly. Staff who drive themselves are dismissed after the camper buses depart at 4:00.</p>",
    },
    {
      label: "Experience",
      heading: "Experience",
      body:
        "<p>Even if you've never worked at a camp before, we welcome you to Riverbend! Many of our staff are first timers, whether they be high school seniors, college students or experienced teachers. Even if you have never been a camper before, we highly encourage you to apply.</p>" +
        "<p>We value a wide variety of experiences and backgrounds and always love to welcome new members to our community.</p>" +
        "<p>Our group leaders coach and guide new and returning staff members throughout the summer.</p>",
    },
    {
      label: "Training",
      heading: "Counselor Training",
      body:
        "<p>Orientation is a big part of Camp Riverbend's staff experience and a whole lot of fun! During June 18-22, 2025, we will create our summer community, learn how to work together, and prepare to give our campers the best summer ever.</p>" +
        "<p>It's fun but it's serious work too. You'll be getting a lot of information about Camp policies and procedures, as well as tips for working with children. Attendance at Orientation is required for all staff members.</p>" +
        "<p>Additional training, feedback, and coaching occurs throughout the summer. Our Owners/Directors are very hands-on, and our veteran senior staff closely supervise their counselors, groups, and activities.</p>",
    },
    {
      label: "Internships",
      heading: "Internship Opportunities",
      body:
        "<p>Camp Riverbend is proud to offer all of its counselors the opportunity to pursue multiple internship opportunities in addition to their regular roles at Camp.</p>" +
        "<p>We currently have counselors earning internship credits in Communications &amp; Media, Education, Social Work, and Sports Management.</p>" +
        '<p>Looking for an internship in a different? Contact <a href="mailto:jenni@campriverbend.com">jenni@campriverbend.com</a> to discuss potential opportunities.</p>' +
        '<p><a href="https://cdn.campriverbend.com/wp-content/uploads/2023/03/29073710/Copy-of-Undergraduate-Course-Information.pdf" target="_blank">Click here for more information</a></p>',
    },
    {
      label: "Perks",
      heading: "Perks",
      body:
        "<p>Camp Riverbend provides lunch and snacks for everyone. Daily options include hot lunch, salads, sandwiches, bagels, and yogurt. Daily specials vary from pizza to BBQ Fridays where hotdogs, hamburgers, and veggie burgers are served.</p>" +
        "<p>Every day starts with coffee in a classic Camp Riverbend mug with occasional morning treats! A hot and cold coffee station is available to staff throughout the day.</p>" +
        "<p>Every day ends with ice cream (or ice) for every camper and staff member. Do you prefer Oreo chipwiches or lemonade ice?</p>",
    },
    {
      label: "What It Takes",
      heading: "What It Takes",
      body:
        "<p>Enthusiasm: When you get excited about an activity, your campers will too!</p>" +
        "<p>Flexibility: Things can change during the day</p>" +
        "<p>Energy: Lots of activities, all day long</p>" +
        "<p>Playfulness: You are working with children</p>" +
        "<p>Patience: You are working with children!</p>",
    },
  ] as FaqTabRow[],
};
