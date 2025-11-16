'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Menu, X, Settings, Archive, BarChart3, ExternalLink, Search, Download, Send, AlertCircle, CheckCircle, Clock, TrendingUp } from 'lucide-react'

// Sample startup data with realistic details
const SAMPLE_STARTUPS = [
  {
    id: 1,
    company_name: "NeuroSync AI",
    description: "AI-powered data processing and predictive analytics for enterprise",
    funding_amount: "$25M",
    funding_stage: "Series B",
    lead_investor: "Sequoia Capital",
    other_investors: ["Andreessen Horowitz", "Insight Partners"],
    announcement_date: "2025-01-10",
    sector: "Enterprise AI",
    source_url: "https://example.com/neurosync",
    key_technologies: ["GPT-4", "Custom ML Models", "Real-time Processing"],
    geographic_location: "San Francisco, CA",
    ai_exposure_score: 8.5,
    enterprise_focus_score: 9.0,
    combined_score: 8.75,
    strategic_assessment: "Strong enterprise focus with proven customer base including IBM and Deloitte. Significant AI integration capabilities.",
    risk_factors: ["Competitive landscape", "Regulatory uncertainty in data privacy"],
    next_steps: "Schedule demo with product team",
    enterprise_clients: ["IBM", "Deloitte", "Accenture"],
    ai_use_cases: "Document processing, predictive analytics, automated decision-making"
  },
  {
    id: 2,
    company_name: "CloudVault Security",
    description: "Zero-knowledge encrypted cloud storage for enterprises",
    funding_amount: "$18M",
    funding_stage: "Series A",
    lead_investor: "Menlo Ventures",
    other_investors: ["Greylock Partners"],
    announcement_date: "2025-01-09",
    sector: "Security",
    source_url: "https://example.com/cloudvault",
    key_technologies: ["End-to-End Encryption", "Blockchain", "Zero Knowledge Proofs"],
    geographic_location: "Boston, MA",
    ai_exposure_score: 4.2,
    enterprise_focus_score: 8.5,
    combined_score: 6.35,
    strategic_assessment: "Minimal AI exposure but strong enterprise security focus. Suitable for B2B2C channel partnerships.",
    risk_factors: ["Limited AI differentiation", "Enterprise sales cycle"],
    next_steps: "Review security certification requirements",
    enterprise_clients: ["Goldman Sachs", "JPMorgan"],
    ai_use_cases: "Threat detection, anomaly detection"
  },
  {
    id: 3,
    company_name: "DataFlow Intelligence",
    description: "Real-time data integration platform with ML-powered quality assurance",
    funding_amount: "$32M",
    funding_stage: "Series B",
    lead_investor: "Tiger Global",
    other_investors: ["Lightspeed Venture Partners", "Bessemer Venture Partners"],
    announcement_date: "2025-01-08",
    sector: "Data Infrastructure",
    source_url: "https://example.com/dataflow",
    key_technologies: ["Machine Learning", "Real-time Streaming", "Cloud Native"],
    geographic_location: "New York, NY",
    ai_exposure_score: 7.8,
    enterprise_focus_score: 8.8,
    combined_score: 8.3,
    strategic_assessment: "Excellent positioned in data infrastructure space with strong ML integration. Multiple Fortune 500 customers.",
    risk_factors: ["Growing competition", "Integration complexity"],
    next_steps: "Request technical architecture review",
    enterprise_clients: ["Netflix", "Uber", "Stripe"],
    ai_use_cases: "Data quality monitoring, anomaly detection, intelligent data routing"
  },
  {
    id: 4,
    company_name: "VisionPro Analytics",
    description: "Computer vision platform for retail and logistics optimization",
    funding_amount: "$12M",
    funding_stage: "Series A",
    lead_investor: "Index Ventures",
    other_investors: ["Accel"],
    announcement_date: "2025-01-07",
    sector: "Computer Vision",
    source_url: "https://example.com/visionpro",
    key_technologies: ["Computer Vision", "Real-time Processing", "Edge AI"],
    geographic_location: "Seattle, WA",
    ai_exposure_score: 9.2,
    enterprise_focus_score: 7.5,
    combined_score: 8.35,
    strategic_assessment: "Highly specialized AI solution with strong enterprise adoption in retail/logistics verticals.",
    risk_factors: ["Niche market", "Hardware dependency"],
    next_steps: "Evaluate pilot program opportunity",
    enterprise_clients: ["Walmart", "Costco", "DHL"],
    ai_use_cases: "Inventory optimization, customer behavior analysis, supply chain visibility"
  },
  {
    id: 5,
    company_name: "LanguageCore NLP",
    description: "Natural language processing APIs for customer service automation",
    funding_amount: "$8M",
    funding_stage: "Seed",
    lead_investor: "Y Combinator",
    other_investors: ["Founder Collective"],
    announcement_date: "2025-01-06",
    sector: "NLP/Language AI",
    source_url: "https://example.com/languagecore",
    key_technologies: ["Transformer Models", "Multilingual NLP", "Real-time API"],
    geographic_location: "Los Angeles, CA",
    ai_exposure_score: 8.9,
    enterprise_focus_score: 6.2,
    combined_score: 7.55,
    strategic_assessment: "Pure-play NLP company with strong technical foundation but early enterprise adoption.",
    risk_factors: ["Early stage", "Market competition from tech giants"],
    next_steps: "Monitor customer acquisition metrics",
    enterprise_clients: ["DocuSign", "HubSpot"],
    ai_use_cases: "Customer support automation, sentiment analysis, content classification"
  },
  {
    id: 6,
    company_name: "QuantumLeap Financial",
    description: "AI-driven algorithmic trading and risk management platform",
    funding_amount: "$45M",
    funding_stage: "Series C",
    lead_investor: "Citadel",
    other_investors: ["Spark Capital", "General Catalyst"],
    announcement_date: "2025-01-05",
    sector: "FinTech AI",
    source_url: "https://example.com/quantumleap",
    key_technologies: ["Deep Learning", "Quantum Computing Research", "Real-time Analytics"],
    geographic_location: "New York, NY",
    ai_exposure_score: 9.7,
    enterprise_focus_score: 9.5,
    combined_score: 9.6,
    strategic_assessment: "Exceptional AI integration with enterprise financial services clients. Industry-leading scores.",
    risk_factors: ["Regulatory requirements", "Market volatility"],
    next_steps: "Arrange partnership discussion with trading desk",
    enterprise_clients: ["BlackRock", "Vanguard", "Fidelity"],
    ai_use_cases: "Portfolio optimization, market prediction, risk modeling, fraud detection"
  }
]

type Screen = 'dashboard' | 'archive' | 'settings'
type Priority = 'High Priority' | 'Medium Priority' | 'Lower Priority'

export default function HomePage() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedStartup, setSelectedStartup] = useState<any>(null)
  const [showDistributionModal, setShowDistributionModal] = useState(false)
  const [distributionChannel, setDistributionChannel] = useState<'email' | 'slack'>('email')
  const [emailRecipients, setEmailRecipients] = useState('')
  const [slackChannel, setSlackChannel] = useState('')
  const [reportInProgress, setReportInProgress] = useState(false)
  const [researchCompleted, setResearchCompleted] = useState(true)
  const [archiveFilter, setArchiveFilter] = useState('7')
  const [scheduleTime, setScheduleTime] = useState('09:00')
  const [distributions, setDistributions] = useState<any[]>([])

  // Simulate research progress
  useEffect(() => {
    const timer = setTimeout(() => {
      setReportInProgress(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const getScoreBadgeColor = (score: number) => {
    if (score >= 8) return 'bg-green-100 text-green-900'
    if (score >= 6) return 'bg-blue-100 text-blue-900'
    if (score >= 4) return 'bg-yellow-100 text-yellow-900'
    return 'bg-red-100 text-red-900'
  }

  const getPriorityByScore = (combined: number): Priority => {
    if (combined >= 8.5) return 'High Priority'
    if (combined >= 7) return 'Medium Priority'
    return 'Lower Priority'
  }

  const startupsByPriority = {
    'High Priority': SAMPLE_STARTUPS.filter(s => s.combined_score >= 8.5),
    'Medium Priority': SAMPLE_STARTUPS.filter(s => s.combined_score >= 7 && s.combined_score < 8.5),
    'Lower Priority': SAMPLE_STARTUPS.filter(s => s.combined_score < 7)
  }

  const handleDistributeReport = () => {
    if ((distributionChannel === 'email' && !emailRecipients.trim()) ||
        (distributionChannel === 'slack' && !slackChannel.trim())) {
      return
    }

    const newDistribution = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      channel: distributionChannel,
      recipients: distributionChannel === 'email' ? emailRecipients : slackChannel,
      totalStartups: SAMPLE_STARTUPS.length,
      status: 'delivered'
    }

    setDistributions([newDistribution, ...distributions])
    setShowDistributionModal(false)
    setEmailRecipients('')
    setSlackChannel('')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-white border-r border-gray-200 overflow-hidden flex flex-col`}>
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-600">FundingIntel</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveScreen('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
              activeScreen === 'dashboard'
                ? 'bg-blue-50 text-blue-600 font-medium'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <BarChart3 size={20} />
            <span>Reports Dashboard</span>
          </button>
          <button
            onClick={() => setActiveScreen('archive')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
              activeScreen === 'archive'
                ? 'bg-blue-50 text-blue-600 font-medium'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Archive size={20} />
            <span>Reports Archive</span>
          </button>
          <button
            onClick={() => setActiveScreen('settings')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
              activeScreen === 'settings'
                ? 'bg-blue-50 text-blue-600 font-medium'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">Tech Funding Intelligence Platform</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <p className="text-sm text-gray-500">Today's Report</p>
              <p className="text-lg font-semibold text-gray-900">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {reportInProgress ? (
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-lg">
                <Clock size={16} className="text-blue-600 animate-spin" />
                <span className="text-sm text-blue-600">Research in Progress</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1 bg-green-50 rounded-lg">
                <CheckCircle size={16} className="text-green-600" />
                <span className="text-sm text-green-600">Report Ready</span>
              </div>
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8">
          {/* Dashboard Screen */}
          {activeScreen === 'dashboard' && (
            <div className="space-y-8">
              {/* Report Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Report Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Total Startups Analyzed</p>
                      <p className="text-3xl font-bold text-gray-900">{SAMPLE_STARTUPS.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Avg AI Exposure Score</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {(SAMPLE_STARTUPS.reduce((sum, s) => sum + s.ai_exposure_score, 0) / SAMPLE_STARTUPS.length).toFixed(1)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Avg Enterprise Score</p>
                      <p className="text-3xl font-bold text-purple-600">
                        {(SAMPLE_STARTUPS.reduce((sum, s) => sum + s.enterprise_focus_score, 0) / SAMPLE_STARTUPS.length).toFixed(1)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Last Updated</p>
                      <p className="text-sm text-gray-900 font-medium">{new Date().toLocaleTimeString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Startups by Priority */}
              {(['High Priority', 'Medium Priority', 'Lower Priority'] as const).map((priority) => (
                <div key={priority}>
                  <div className="mb-4">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                      {priority === 'High Priority' && <TrendingUp className="text-green-600" size={24} />}
                      {priority}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {startupsByPriority[priority].length} startups identified
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {startupsByPriority[priority].map((startup) => (
                      <Card key={startup.id} className="hover:shadow-lg transition cursor-pointer" onClick={() => setSelectedStartup(startup)}>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base">{startup.company_name}</CardTitle>
                          <p className="text-xs text-gray-600 mt-1">{startup.sector}</p>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{startup.funding_amount}</p>
                            <p className="text-xs text-gray-600">{startup.funding_stage} · {startup.lead_investor}</p>
                          </div>
                          <Separator />
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-600">AI Exposure</span>
                              <Badge className={getScoreBadgeColor(startup.ai_exposure_score)}>
                                {startup.ai_exposure_score.toFixed(1)}/10
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-600">Enterprise Focus</span>
                              <Badge className={getScoreBadgeColor(startup.enterprise_focus_score)}>
                                {startup.enterprise_focus_score.toFixed(1)}/10
                              </Badge>
                            </div>
                          </div>
                          <button
                            className="w-full text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center gap-1"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedStartup(startup)
                            }}
                          >
                            View Details
                            <ExternalLink size={12} />
                          </button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}

              {/* Action Bar */}
              <div className="fixed bottom-8 right-8 flex gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <Download size={16} />
                  Export PDF
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2" onClick={() => setShowDistributionModal(true)}>
                  <Send size={16} />
                  Share Report
                </Button>
              </div>
            </div>
          )}

          {/* Archive Screen */}
          {activeScreen === 'archive' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Reports Archive</h2>
                <p className="text-gray-600">Historical daily reports and trend analysis</p>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Archived Reports</CardTitle>
                    <Select value={archiveFilter} onValueChange={setArchiveFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">Last 7 days</SelectItem>
                        <SelectItem value="30">Last 30 days</SelectItem>
                        <SelectItem value="90">Last 90 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => {
                      const date = new Date()
                      date.setDate(date.getDate() - i)
                      return (
                        <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                          <div>
                            <p className="font-medium text-gray-900">{date.toLocaleDateString()}</p>
                            <p className="text-sm text-gray-600">{SAMPLE_STARTUPS.length} startups analyzed</p>
                          </div>
                          <Button variant="outline" size="sm">View Report</Button>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Distribution History */}
              {distributions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Distribution History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {distributions.map((dist) => (
                        <div key={dist.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">
                              {dist.channel === 'email' ? 'Email Distribution' : 'Slack Distribution'}
                            </p>
                            <p className="text-sm text-gray-600">{dist.timestamp}</p>
                            <p className="text-xs text-gray-500 mt-1">{dist.recipients}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-900">Delivered</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Settings Screen */}
          {activeScreen === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Settings</h2>
                <p className="text-gray-600">Configure research parameters and distribution preferences</p>
              </div>

              <Tabs defaultValue="research" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="research">Research</TabsTrigger>
                  <TabsTrigger value="distribution">Distribution</TabsTrigger>
                  <TabsTrigger value="schedule">Schedule</TabsTrigger>
                </TabsList>

                {/* Research Settings */}
                <TabsContent value="research" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Technology Sectors</CardTitle>
                      <CardDescription>Select sectors to monitor</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { id: 1, label: 'Enterprise AI', checked: true },
                        { id: 2, label: 'Data Infrastructure', checked: true },
                        { id: 3, label: 'Security', checked: true },
                        { id: 4, label: 'Computer Vision', checked: true },
                        { id: 5, label: 'NLP/Language AI', checked: true },
                        { id: 6, label: 'FinTech AI', checked: true }
                      ].map((sector) => (
                        <label key={sector.id} className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked={sector.checked} className="w-4 h-4 rounded" />
                          <span className="text-gray-700">{sector.label}</span>
                        </label>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Funding Stage Filter</CardTitle>
                      <CardDescription>Include which funding stages</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {['Seed', 'Series A', 'Series B', 'Series C', 'Series D+'].map((stage) => (
                        <label key={stage} className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                          <span className="text-gray-700">{stage}</span>
                        </label>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Minimum Funding Amount</CardTitle>
                      <CardDescription>Only show startups with funding above this threshold</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Input type="number" placeholder="$5,000,000" defaultValue="5000000" />
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Distribution Settings */}
                <TabsContent value="distribution" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Default Email Recipients</CardTitle>
                      <CardDescription>Emails to send reports to</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Input placeholder="analyst@company.com" />
                      <Input placeholder="manager@company.com" />
                      <Button variant="outline" className="w-full">Add Another</Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Slack Channels</CardTitle>
                      <CardDescription>Default channels for Slack distribution</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Input placeholder="#funding-intel" />
                      <Input placeholder="#research-team" />
                      <Button variant="outline" className="w-full">Add Another</Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Report Format</CardTitle>
                      <CardDescription>Choose distribution format</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Select defaultValue="detailed">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="summary">Summary Only</SelectItem>
                          <SelectItem value="detailed">Detailed Report</SelectItem>
                          <SelectItem value="both">Both Formats</SelectItem>
                        </SelectContent>
                      </Select>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Schedule Settings */}
                <TabsContent value="schedule" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Research Schedule</CardTitle>
                      <CardDescription>Configure when research runs automatically</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Daily Run Time</label>
                        <Input type="time" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                        <Select defaultValue="est">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="est">Eastern Time (ET)</SelectItem>
                            <SelectItem value="cst">Central Time (CT)</SelectItem>
                            <SelectItem value="mst">Mountain Time (MT)</SelectItem>
                            <SelectItem value="pst">Pacific Time (PT)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                        <span className="text-gray-700">Enable automated research</span>
                      </label>
                      <Button className="w-full">Test Research Run</Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Next Scheduled Run</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-lg font-semibold text-gray-900">Tomorrow at {scheduleTime}</p>
                      <p className="text-sm text-gray-600 mt-2">Research workflow will automatically start and generate daily report</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Save Settings</Button>
            </div>
          )}
        </div>
      </main>

      {/* Startup Detail Modal */}
      <Dialog open={!!selectedStartup} onOpenChange={(open) => !open && setSelectedStartup(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedStartup && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedStartup.company_name}</DialogTitle>
                <DialogDescription>{selectedStartup.description}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Header Info */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-600">Funding</p>
                    <p className="font-semibold text-gray-900">{selectedStartup.funding_amount}</p>
                    <p className="text-xs text-gray-600">{selectedStartup.funding_stage}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Lead Investor</p>
                    <p className="font-semibold text-gray-900">{selectedStartup.lead_investor}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Location</p>
                    <p className="font-semibold text-gray-900">{selectedStartup.geographic_location}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Announced</p>
                    <p className="font-semibold text-gray-900">{selectedStartup.announcement_date}</p>
                  </div>
                </div>

                {/* Scores */}
                <div className="grid grid-cols-3 gap-3">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-xs text-gray-600 mb-1">AI Exposure</p>
                      <Badge className={getScoreBadgeColor(selectedStartup.ai_exposure_score)}>
                        {selectedStartup.ai_exposure_score.toFixed(1)}/10
                      </Badge>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-xs text-gray-600 mb-1">Enterprise Focus</p>
                      <Badge className={getScoreBadgeColor(selectedStartup.enterprise_focus_score)}>
                        {selectedStartup.enterprise_focus_score.toFixed(1)}/10
                      </Badge>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-xs text-gray-600 mb-1">Combined</p>
                      <Badge className={getScoreBadgeColor(selectedStartup.combined_score)}>
                        {selectedStartup.combined_score.toFixed(2)}/10
                      </Badge>
                    </CardContent>
                  </Card>
                </div>

                {/* Two Column Analysis */}
                <div className="grid grid-cols-2 gap-4">
                  {/* AI Exposure */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">AI Technology Exposure</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-gray-900 mb-1">Key Technologies</p>
                        <div className="space-y-1">
                          {selectedStartup.key_technologies.map((tech: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="text-xs">{tech}</Badge>
                          ))}
                        </div>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-xs font-semibold text-gray-900 mb-1">AI Use Cases</p>
                        <p className="text-xs text-gray-700 leading-relaxed">{selectedStartup.ai_use_cases}</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Enterprise Focus */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Enterprise Customer Base</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-gray-900 mb-2">Known Enterprise Clients</p>
                        <div className="space-y-1">
                          {selectedStartup.enterprise_clients.map((client: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                              {client}
                            </div>
                          ))}
                        </div>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-xs font-semibold text-gray-900 mb-1">Market Positioning</p>
                        <p className="text-xs text-gray-700 leading-relaxed">{selectedStartup.sector} - Strong B2B focus</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Strategic Assessment */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Strategic Assessment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Assessment</p>
                      <p className="text-sm text-gray-700 leading-relaxed">{selectedStartup.strategic_assessment}</p>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-xs font-semibold text-gray-900 mb-2">Risk Factors</p>
                      <ul className="space-y-1">
                        {selectedStartup.risk_factors.map((risk: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                            <AlertCircle size={12} className="mt-0.5 flex-shrink-0 text-orange-600" />
                            {risk}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-xs font-semibold text-gray-900 mb-1">Recommended Next Steps</p>
                      <p className="text-sm text-blue-600 font-medium">{selectedStartup.next_steps}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Source Link */}
                <Button variant="outline" className="w-full" asChild>
                  <a href={selectedStartup.source_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <ExternalLink size={16} />
                    View Funding Announcement
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Report Distribution Modal */}
      <Dialog open={showDistributionModal} onOpenChange={setShowDistributionModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Report</DialogTitle>
            <DialogDescription>Choose how to distribute today's funding intelligence report</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Distribution Channel</label>
              <Select value={distributionChannel} onValueChange={(val: any) => setDistributionChannel(val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="slack">Slack</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {distributionChannel === 'email' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Recipient Emails</label>
                <Input
                  placeholder="analyst@company.com, manager@company.com"
                  value={emailRecipients}
                  onChange={(e) => setEmailRecipients(e.target.value)}
                />
                <p className="text-xs text-gray-500">Separate multiple emails with commas</p>
              </div>
            )}

            {distributionChannel === 'slack' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Slack Channel</label>
                <Input
                  placeholder="#funding-intel"
                  value={slackChannel}
                  onChange={(e) => setSlackChannel(e.target.value)}
                />
              </div>
            )}

            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-900">
                Report contains analysis of {SAMPLE_STARTUPS.length} startups with combined insights from Funding News Researcher and Startup Evaluator agents.
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowDistributionModal(false)}>Cancel</Button>
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleDistributeReport}
                disabled={
                  (distributionChannel === 'email' && !emailRecipients.trim()) ||
                  (distributionChannel === 'slack' && !slackChannel.trim())
                }
              >
                Send Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

interface CardDescriptionProps {
  children: React.ReactNode
  className?: string
}

function CardDescription({ children, className = '' }: CardDescriptionProps) {
  return <p className={`text-sm text-gray-600 ${className}`}>{children}</p>
}
