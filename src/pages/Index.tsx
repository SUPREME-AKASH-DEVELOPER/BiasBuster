
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { analyzeBias, generateNeutralDescription } from '@/utils/biasAnalyzer';
import { Download, FileText, AlertTriangle, CheckCircle2, Copy, RefreshCw, PenLine, FileCheck } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const BiasBuster: React.FC = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('analysis');
  const [animateScore, setAnimateScore] = useState(false);
  const { toast } = useToast();

  const [analysisResult, setAnalysisResult] = useState<{
    biasedTerms: string[];
    suggestions: Record<string, string>;
    biasScore: number;
    categorizedBias: Record<string, string[]>;
    explanation: Record<string, string>;
    neutralDescription?: string;
  } | null>(null);

  useEffect(() => {
    if (analysisResult) {
      // Trigger animation when results load
      setTimeout(() => setAnimateScore(true), 100);
    } else {
      setAnimateScore(false);
    }
  }, [analysisResult]);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      toast({
        title: "Empty Description",
        description: "Please enter a job description to analyze.",
        variant: "destructive"
      });
      return;
    }
    
    setIsAnalyzing(true);
    setAnimateScore(false);
    
    // Simulating API call delay
    setTimeout(() => {
      const result = analyzeBias(jobDescription);
      const neutralDescription = generateNeutralDescription(jobDescription, result);
      
      setAnalysisResult({
        ...result,
        neutralDescription
      });
      
      setIsAnalyzing(false);
      
      if (result.biasedTerms.length > 0) {
        toast({
          title: "Analysis Complete",
          description: `Found ${result.biasedTerms.length} potentially biased terms.`,
        });
      } else {
        toast({
          title: "Analysis Complete",
          description: "No significant bias detected!",
          variant: "default"
        });
      }
    }, 1000);
  };

  const handleDownload = () => {
    if (analysisResult?.neutralDescription) {
      const blob = new Blob([analysisResult.neutralDescription], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'bias-free-job-description.txt';
      link.click();
      URL.revokeObjectURL(url);
      
      toast({
        title: "Downloaded Successfully",
        description: "Your bias-free job description has been downloaded."
      });
    }
  };

  const handleCopy = () => {
    if (analysisResult?.neutralDescription) {
      navigator.clipboard.writeText(analysisResult.neutralDescription);
      
      toast({
        title: "Copied to Clipboard",
        description: "Bias-free description copied to clipboard."
      });
    }
  };

  const handleClear = () => {
    setJobDescription('');
    setAnalysisResult(null);
    setActiveTab('analysis');
    setAnimateScore(false);
  };

  const sampleDescription = `We are looking for a young, energetic rockstar developer to join our team. The ideal candidate should be a digital native who fits our cultural fit. Strong technical skills and workmanship are required. The chairman will review all applications personally. Must be physically fit and able-bodied. Preference for Ivy League graduates.`;

  const handleUseSample = () => {
    setJobDescription(sampleDescription);
  };

  const getBiasScoreColor = (score: number) => {
    if (score < 0.3) return 'bg-green-500';
    if (score < 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getBiasScoreText = (score: number) => {
    if (score < 0.3) return 'Low Bias';
    if (score < 0.6) return 'Moderate Bias';
    return 'High Bias';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600/20 via-purple-500/10 to-teal-400/20">
      <div className="container mx-auto p-3 md:p-6 animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-center bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
            BiasBuster
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl text-center text-lg">
            Eliminate unconscious bias in your job descriptions with AI-powered analysis
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="mb-8 overflow-hidden border-white/20 shadow-xl glass card-hover">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-white/10">
              <CardTitle className="flex items-center text-2xl">
                <PenLine className="mr-2 h-6 w-6 text-primary" /> 
                Job Description Analysis
              </CardTitle>
              <CardDescription>
                Paste your job description below and click analyze to check for biased language
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col space-y-4">
                <div className="flex justify-between items-center">
                  <div className="space-x-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" onClick={handleUseSample} className="flex gap-2">
                            <FileText className="h-4 w-4" />
                            Use Sample
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          Load a sample biased job description
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" onClick={handleClear} className="flex gap-2">
                            <RefreshCw className="h-4 w-4" />
                            Clear
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          Clear the form and start over
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>

                <Textarea
                  placeholder="Paste your job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="mb-4 min-h-[200px] border-white/20 shadow-inner focus-visible:ring-primary/50 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm"
                />
                
                <Button 
                  onClick={handleAnalyze} 
                  className="w-full btn-gradient" 
                  disabled={isAnalyzing || !jobDescription.trim()}
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                      Analyzing...
                    </>
                  ) : (
                    <>Analyze for Bias</>
                  )}
                </Button>
              </div>

              {analysisResult && (
                <div className="mt-8 space-y-6 animate-fade-in">
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-lg">
                        Bias Score: {Math.round(analysisResult.biasScore * 100)}/100
                      </h3>
                      <Badge className={`
                        ${analysisResult.biasScore < 0.3 ? "bg-green-500/90" : 
                          analysisResult.biasScore < 0.6 ? "bg-yellow-500/90" : 
                          "bg-red-500/90"} 
                        backdrop-blur-sm shadow-sm`}
                      >
                        {getBiasScoreText(analysisResult.biasScore)}
                      </Badge>
                    </div>
                    <Progress 
                      value={animateScore ? analysisResult.biasScore * 100 : 0} 
                      className="h-3 bg-gray-200/50 backdrop-blur-sm" 
                      indicatorClassName={`${getBiasScoreColor(analysisResult.biasScore)} backdrop-blur-sm`}
                    />
                  </div>

                  <Tabs 
                    defaultValue="analysis" 
                    value={activeTab} 
                    onValueChange={setActiveTab}
                    className="animate-fade-in"
                  >
                    <TabsList className="grid grid-cols-2 mb-4 w-full">
                      <TabsTrigger value="analysis" className="flex gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Analysis Results
                      </TabsTrigger>
                      <TabsTrigger value="revised" className="flex gap-2">
                        <FileCheck className="h-4 w-4" />
                        Bias-Free Version
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="analysis" className="space-y-4 animate-fade-in">
                      {analysisResult.biasedTerms.length > 0 ? (
                        <div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(analysisResult.categorizedBias).map(([category, terms]) => {
                              if (terms.length === 0) return null;
                              
                              return (
                                <Card key={category} className="overflow-hidden border-white/10 shadow-md bg-white/70 dark:bg-gray-900/70 backdrop-blur-md card-hover">
                                  <CardHeader className="bg-white/50 dark:bg-gray-800/50 p-4 border-b border-white/10">
                                    <CardTitle className="text-base capitalize flex items-center">
                                      <AlertTriangle className="mr-2 h-4 w-4 text-amber-500" />
                                      {category.replace('_', ' ')} Bias
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="p-4">
                                    <ul className="space-y-3">
                                      {terms.map(term => (
                                        <li key={term} className="text-sm bg-white/50 dark:bg-gray-800/50 p-3 rounded-lg border border-white/10 shadow-sm">
                                          <div className="flex flex-wrap gap-2 items-center mb-1">
                                            <Badge variant="destructive" className="font-mono">{term}</Badge>
                                            <span className="text-gray-400">→</span>
                                            <Badge variant="success" className="font-mono">{analysisResult.suggestions[term]}</Badge>
                                          </div>
                                          <p className="text-xs text-gray-600 dark:text-gray-300 mt-2">{analysisResult.explanation[term]}</p>
                                        </li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center p-8 bg-green-50 dark:bg-green-900/20 backdrop-blur-sm rounded-lg text-center border border-green-200 dark:border-green-900/30 shadow-lg">
                          <div>
                            <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-2" />
                            <h3 className="text-xl font-medium text-green-700 dark:text-green-400">No significant bias detected!</h3>
                            <p className="text-green-600 dark:text-green-400 mt-1">This job description appears to use inclusive language.</p>
                          </div>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="revised" className="animate-fade-in">
                      <Card className="border-white/10 shadow-lg glass">
                        <CardHeader className="pb-2 border-b border-white/10">
                          <CardTitle className="text-lg flex items-center">
                            <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" /> Bias-Free Version
                          </CardTitle>
                          <CardDescription>
                            We've rewritten your job description to be more inclusive
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-5">
                          <div className="bg-white/80 dark:bg-gray-800/80 p-4 rounded-lg border border-white/20 shadow-inner mb-4">
                            <p className="whitespace-pre-wrap">{analysisResult.neutralDescription}</p>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <Button onClick={handleCopy} variant="outline" className="flex-1 gap-2 hover:bg-white/20">
                              <Copy className="h-4 w-4" /> Copy Text
                            </Button>
                            <Button onClick={handleDownload} variant="outline" className="flex-1 gap-2 hover:bg-white/20">
                              <Download className="h-4 w-4" /> Download .txt
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              )}
            </CardContent>
          </Card>
          
          {!analysisResult && (
            <div className="text-center p-8 text-gray-500 dark:text-gray-400 animate-fade-in">
              <FileText className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p>Enter your job description and click "Analyze" to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BiasBuster;
