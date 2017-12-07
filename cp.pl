$src=$ARGV[0];
#print $src;
@txt=glob "$src/*.txt";
#print join "\n",@txt;
#exit;
for $file (@txt) {
        $n=substr ($file,length("$src/"));
	#@fns=split /[\\\/]/, $file;
	#$n=@fns[@fns-1];
	$n=~s/\.txt$/.md/;
	next if (-e $n);
	print "$n\n";
	#next; 
	open IN, $file;
	open OUT,">","$n";
	print OUT "<!-- Converted from Tonyu2 non-md document -->
\n";
	print OUT while(<IN>);
	close OUT;
	close IN;
}
