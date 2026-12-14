// The apology letter. One string per paragraph. Wrap a phrase in {{double braces}} for muted-raspberry emphasis.
export const apologyOpening = [
  'Not every moment of our story has been perfect',
  'And some of the moments I wish I could change are the ones where I hurt you',
]

export const apologyHeading = "I'm sorry, my love"

export const apologySalutation = 'To my Kira,'

export const apologyParagraphs: string[] = [
  'Before I celebrate these nine beautiful months with you there is something my heart needs to say',
  "{{I'm sorry, my love.}}",
  "I'm sorry for the times my words hurt you for the moments my actions made you feel unloved and for every time I failed to give your heart the gentleness it deserved",
  'You deserved understanding patience comfort and love from me And I know there have been moments when I failed to give you those things',
  'If I could go back and change those moments I would Not because I want our story to be perfect but because I never wanted to become a reason behind your tears',
  'Kira if there is one thing I want to do in your life it is to love you with everything I have',
  'To support you through every phase of your life To stand beside you when things get difficult To celebrate your smallest achievements To believe in your dreams even on the days when you struggle to believe in yourself',
  'I want to be someone who brings peace to your heart not pain',
  "I want to be there when you're happy when you're sad when you're overthinking when you're chasing your dreams and when you don't even know how to explain what you're feeling",
  'I want to love you through all of it',
  'Sometimes I wish you could see yourself through my eyes because then you would understand just how precious you are to me',
  'You are not just someone I want to spend beautiful days with You are someone whose happiness feelings dreams and peace genuinely matter to me',
  'I want to be there when life feels easy and I want to support you when life feels difficult',
  'I want to be someone you can talk to without being afraid of being misunderstood Someone who listens to your heart respects your feelings and gives you the space and understanding you deserve',
  "And I don't want these to remain beautiful words on a screen I want my actions my patience my understanding and the way I treat you to prove them to you",
  'I cannot promise that I will always be perfect But I can promise to take responsibility for my mistakes listen to your feelings and keep working on becoming a better partner',
  "{{You don't have to forget the hurt or forgive me simply because I've written this}} Your feelings matter to me and I want to give them the respect they deserve",
  "My love for you isn't limited to these nine months",
  'I want to love you care for you believe in you and support you until my very last breath',
  "Even when life changes even when things aren't easy I want to keep showing up for you",
  'I want to celebrate every version of you The happy you the emotional you the ambitious you the tired you and the you who sometimes just needs a little extra love',
  "I'm sorry for the moments I made you feel anything less than loved",
  'You deserve a love that feels safe gentle and consistent And I want to put in the effort to give you that love',
  'I cannot change yesterday but I can choose how I love you today and how I treat you tomorrow',
  'And I want to make that choice with more patience more understanding, more kindness and more love',
  'I love you my Kira More than I have ever been able to put into words',
]

export const apologySignOff = 'Always with love,'
export const apologySignature = 'Your Pinu.'

export interface OpenWhenLetter {
  key: string
  title: string
  lines: string[]
}

export const openWhenLetters: OpenWhenLetter[] = [
  {
    key: 'miss',
    title: 'For when you miss me',
    lines: [
      'My Kira,',
      'I wish I could be beside you every time you miss me I wish I could hold your hand, pull you into a hug and remind you how much you mean to me',
      'Until we can be together again remember that even the smallest things remind me of you',
      'You have become such a beautiful part of my everyday life',
      'I miss you too, my love',
    ],
  },
  {
    key: 'bad-day',
    title: "For when you've had a bad day",
    lines: [
      'My love,',
      "You don't have to have everything figured out today",
      "You don't have to smile when you don't feel like smiling",
      'Take the time you need Rest breathe and be gentle with yourself',
      'Your worth is not measured by how productive or perfect your day was',
      'Whenever you want to talk I want to listen',
      "I'm proud of you even on the days that feel difficult",
    ],
  },
  {
    key: 'alone',
    title: 'For when you feel alone',
    lines: [
      'Kira,',
      'I hope you always remember how deeply you are loved',
      'Even when I cannot physically be beside you I want you to know that your feelings matter to me',
      'You deserve comfort understanding and kindness',
      'Whenever you need someone to listen I want to be there for you',
      "You don't have to hide your feelings from me",
    ],
  },
  {
    key: 'overthinking',
    title: "For when you're overthinking",
    lines: [
      'My Kira,',
      'Whatever is going through your mind right now your feelings deserve to be heard',
      'You can tell me what is bothering you even if the words are difficult to find',
      'I want us to understand each other with patience rather than assumptions',
      'You matter to me and I want to make our relationship a place where we can communicate honestly and gently',
    ],
  },
  {
    key: 'angry',
    title: "For when you're angry with me",
    lines: [
      'My love,',
      'Your feelings are important even when they are difficult for me to hear',
      'If I have hurt you I want to understand what happened and take responsibility for my part',
      'You deserve to be listened to, not dismissed',
      'Take whatever time and space you need',
      "When you're ready I hope we can talk with kindness and understanding",
    ],
  },
  {
    key: 'loved',
    title: 'For when you need to remember how much you’re loved',
    lines: [
      'My Kira,',
      'I love your smile your little habits your ambitions your beautiful heart and the countless little things that make you who you are',
      'I love the ordinary moments with you just as much as the special ones',
      'I want to keep discovering new reasons to appreciate you',
      'And I want you to feel that love through the way I treat you not only through the things I say',
      'You are incredibly precious to me',
    ],
  },
]
