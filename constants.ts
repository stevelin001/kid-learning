import { Level, QuestionType } from './types';

// Icons using lucide-react names (handled in component)
export const LEVELS: Level[] = [
  {
    id: 'pinyin-1',
    title: '拼音大闯关',
    description: '看拼音写词语 (PDF 1)',
    icon: 'Type',
    color: 'bg-green-500',
    questions: [
      {
        id: 'q1-1',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: 'měi lì',
        subPrompt: '选择正确的词语',
        options: ['每日', '美丽', '魅力', '每粒'],
        correctAnswer: '美丽',
        explanation: '“měi lì” 对应的词语是 “美丽”。'
      },
      {
        id: 'q1-2',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: 'chū mén',
        subPrompt: '选择正确的词语',
        options: ['初门', '出门', '除闷', '处门'],
        correctAnswer: '出门',
        explanation: '“chū mén” 对应的词语是 “出门”。'
      },
      {
        id: 'q1-3',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: 'bǎo bèi',
        subPrompt: '选择正确的词语',
        options: ['报备', '包背', '宝贝', '保备'],
        correctAnswer: '宝贝',
        explanation: '“bǎo bèi” 对应的词语是 “宝贝”。'
      },
      {
        id: 'q1-4',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: 'yuè liàng',
        subPrompt: '选择正确的词语',
        options: ['月亮', '越亮', '阅粮', '岳凉'],
        correctAnswer: '月亮',
        explanation: '“yuè liàng” 对应的词语是 “月亮”。'
      }
    ]
  },
  {
    id: 'polyphone-1',
    title: '多音字挑战',
    description: '选择正确的读音 (PDF 1)',
    icon: 'Music',
    color: 'bg-purple-500',
    questions: [
      {
        id: 'q2-1',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: '姥姥家有一个很大的__场__院。',
        subPrompt: '选择“场”的正确读音',
        options: ['cháng', 'chǎng'],
        correctAnswer: 'cháng',
        explanation: '场院 (cháng yuàn) 指平坦的空地，多用来翻晒粮食。'
      },
      {
        id: 'q2-2',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: '村头的广__场__上，正在举办舞会。',
        subPrompt: '选择“场”的正确读音',
        options: ['cháng', 'chǎng'],
        correctAnswer: 'chǎng',
        explanation: '广场 (guǎng chǎng) 指面积广阔的场地。'
      },
      {
        id: 'q2-3',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: '这封信有我__转__给她好了。',
        subPrompt: '选择“转”的正确读音',
        options: ['zhuàn', 'zhuǎn'],
        correctAnswer: 'zhuǎn',
        explanation: '转交 (zhuǎn jiāo) 表示改变方向或经手。'
      },
       {
        id: 'q2-4',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: '我在校园里__转__了三圈也没找到他。',
        subPrompt: '选择“转”的正确读音',
        options: ['zhuàn', 'zhuǎn'],
        correctAnswer: 'zhuàn',
        explanation: '转圈 (zhuàn quān) 表示围绕中心运动。'
      }
    ]
  },
  {
    id: 'poetry-1',
    title: '古诗拼图',
    description: '《小儿垂钓》排序 (PDF 1)',
    icon: 'BookOpen',
    color: 'bg-blue-500',
    questions: [
      {
        id: 'q3-1',
        type: QuestionType.ORDERING,
        prompt: '请把古诗《小儿垂钓》按正确顺序排列',
        subPrompt: '拖动句子进行排序',
        options: [
          '路人借问遥招手',
          '怕得鱼惊不应人',
          '蓬头稚子学垂纶',
          '侧坐莓苔草映身'
        ],
        correctAnswer: [
          '蓬头稚子学垂纶',
          '侧坐莓苔草映身',
          '路人借问遥招手',
          '怕得鱼惊不应人'
        ],
        explanation: '正确顺序：蓬头稚子学垂纶，侧坐莓苔草映身。路人借问遥招手，怕得鱼惊不应人。'
      }
    ]
  },
  {
    id: 'poetry-match-1',
    title: '诗句连连看',
    description: '古诗上下句连线 (PDF 2)',
    icon: 'Link',
    color: 'bg-orange-500',
    questions: [
      {
        id: 'q4-1',
        type: QuestionType.MATCHING,
        prompt: '将下列诗句连起来',
        subPrompt: '点击左边，再点击右边对应的句子',
        options: [], // Not used for matching logic directly in this simplified model, handled in logic
        correctAnswer: [
          { left: '清风明月本无价', right: '近水远山皆有情' },
          { left: '雾锁山头山锁雾', right: '天连水尾水连天' },
          { left: '飞流直下三千尺', right: '疑是银河落九天' }
        ],
        explanation: '这是经典的对联和古诗搭配。'
      }
    ]
  },
  {
    id: 'reading-1',
    title: '阅读理解',
    description: '不灰心的大树 (PDF 2)',
    icon: 'Feather',
    color: 'bg-red-500',
    questions: [
      {
        id: 'q5-1',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: '大树想去外国参观，为什么被飞禽拒绝了？',
        subPrompt: '根据短文内容选择',
        options: ['因为大树太重了', '因为大树没有翅膀', '因为飞禽不喜欢大树'],
        correctAnswer: '因为大树没有翅膀',
        explanation: '文中提到：“但是它没有翅膀，被拒绝了。”'
      },
      {
        id: 'q5-2',
        type: QuestionType.MULTIPLE_CHOICE,
        prompt: '最后是谁帮助大树把种子传播到世界各地的？',
        subPrompt: '选择正确答案',
        options: ['走兽', '飞禽', '大风'],
        correctAnswer: '飞禽走兽',
        explanation: '文中提到：“飞禽走兽争着吃果实，把种子传播到世界各地。”'
      }
    ]
  }
];
