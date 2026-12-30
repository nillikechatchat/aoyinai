import { BookOpen, Code2, GitBranch, Github, Globe, MessageSquare, type LucideIcon } from 'lucide-react'

export const socialLinks: { href: string; icon: LucideIcon; label: string; key: 'githubSourceDesc' | 'giteeDesc' | 'atomgitDesc' | 'csdnDesc' | 'oschinaDesc' | 'segmentfaultDesc' }[] = [
  { href: 'https://github.com/nillikechatchat/aoyinai', icon: Github, label: 'GitHub', key: 'githubSourceDesc' },
  { href: 'https://gitee.com/hongjian_Ai', icon: GitBranch, label: 'Gitee', key: 'giteeDesc' },
  { href: 'https://atomgit.com/u012823422', icon: Code2, label: 'AtomGit', key: 'atomgitDesc' },
  { href: 'https://blog.csdn.net/u012823422', icon: BookOpen, label: 'CSDN', key: 'csdnDesc' },
  { href: 'https://my.oschina.net/mfeng', icon: Globe, label: 'OSCHINA', key: 'oschinaDesc' },
  { href: 'https://segmentfault.com/u/nillikechatchat/articles', icon: MessageSquare, label: 'SegmentFault', key: 'segmentfaultDesc' },
]
